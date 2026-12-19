import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultSiteData';
export { DEFAULT_SITE_DATA };
import {
  fetchPublicCms,
  seedCms,
  updateCmsSectionApi,
  importCmsApi,
  resetCmsApi,
  getAdminToken,
} from '../utils/apiClient';

const STORAGE_KEY = 'pickbaby_site_data_v1';


function mergeWithDefaults(parsed) {
  if (!parsed || typeof parsed !== 'object') return DEFAULT_SITE_DATA;
  return {
    ...DEFAULT_SITE_DATA,
    ...parsed,
    admin: { ...DEFAULT_SITE_DATA.admin, ...(parsed.admin || {}) },
    branding: { ...DEFAULT_SITE_DATA.branding, ...(parsed.branding || {}) },
    seo: { ...DEFAULT_SITE_DATA.seo, ...(parsed.seo || {}) },
    home: { ...DEFAULT_SITE_DATA.home, ...(parsed.home || {}) },
    showcase: { ...DEFAULT_SITE_DATA.showcase, ...(parsed.showcase || {}) },
    about: { ...DEFAULT_SITE_DATA.about, ...(parsed.about || {}) },
    terms: { ...DEFAULT_SITE_DATA.terms, ...(parsed.terms || {}) },
    footer: { ...DEFAULT_SITE_DATA.footer, ...(parsed.footer || {}) },
    genderCategories: parsed.genderCategories || DEFAULT_SITE_DATA.genderCategories,
    namesDatabase: parsed.namesDatabase || DEFAULT_SITE_DATA.namesDatabase,
    blogCategories: parsed.blogCategories || DEFAULT_SITE_DATA.blogCategories,
    blogPosts: parsed.blogPosts || DEFAULT_SITE_DATA.blogPosts,
  };
}

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefaults(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to parse saved site data:', e);
    }
    return DEFAULT_SITE_DATA;
  });

  const [backendStatus, setBackendStatus] = useState({
    checked: false,
    online: false,
    dbConnected: false,
    dbMode: 'localStorage',
    error: null,
  });

  const saveTimersRef = useRef({});

  const refreshFromBackend = useCallback(async () => {
    try {
      const res = await fetchPublicCms();
      if (res.empty) {
        const seeded = await seedCms(DEFAULT_SITE_DATA);
        if (seeded?.data) {
          setSiteData((prev) => mergeWithDefaults({ ...seeded.data, admin: { ...prev.admin, ...seeded.data.admin } }));
        }
        setBackendStatus({
          checked: true,
          online: true,
          dbConnected: Boolean(seeded?.db?.connected),
          dbMode: seeded?.db?.mode || 'memory-fallback',
          error: seeded?.db?.error || null,
        });
      } else if (res.data) {
        setSiteData((prev) => mergeWithDefaults({ ...res.data, admin: { ...prev.admin, ...res.data.admin } }));
        setBackendStatus({
          checked: true,
          online: true,
          dbConnected: Boolean(res?.db?.connected),
          dbMode: res?.db?.mode || 'memory-fallback',
          error: res?.db?.error || null,
        });
      }
    } catch (err) {
      setBackendStatus({
        checked: true,
        online: false,
        dbConnected: false,
        dbMode: 'localStorage',
        error: err.message,
      });
    }
  }, []);

  useEffect(() => {
    refreshFromBackend();
  }, [refreshFromBackend]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
    } catch (e) {
      console.warn('Failed to save site data:', e);
    }
  }, [siteData]);

  const updateSection = useCallback(
    (sectionKey, value) => {
      setSiteData((prev) => {
        const nextSection = typeof value === 'function' ? value(prev[sectionKey]) : value;
        const nextState = { ...prev, [sectionKey]: nextSection };

        if (backendStatus.online && getAdminToken()) {
          if (saveTimersRef.current[sectionKey]) {
            clearTimeout(saveTimersRef.current[sectionKey]);
          }
          saveTimersRef.current[sectionKey] = setTimeout(() => {
            updateCmsSectionApi(sectionKey, nextSection).catch((err) => {
              console.warn(`[CMS Sync] Failed to save ${sectionKey}:`, err.message);
            });
          }, 350);
        }

        return nextState;
      });
    },
    [backendStatus.online]
  );

  const resetAllData = useCallback(async () => {
    localStorage.removeItem(STORAGE_KEY);
    setSiteData(DEFAULT_SITE_DATA);
    if (backendStatus.online && getAdminToken()) {
      try {
        await resetCmsApi(DEFAULT_SITE_DATA);
      } catch (err) {
        console.warn('[CMS Reset] Backend reset failed:', err.message);
      }
    }
  }, [backendStatus.online]);

  const importAllData = useCallback(
    async (jsonObj) => {
      const merged = mergeWithDefaults(jsonObj);
      setSiteData(merged);
      if (backendStatus.online && getAdminToken()) {
        try {
          await importCmsApi(merged);
        } catch (err) {
          console.warn('[CMS Import] Backend import failed:', err.message);
        }
      }
    },
    [backendStatus.online]
  );

  return (
    <SiteDataContext.Provider
      value={{
        siteData,
        setSiteData,
        updateSection,
        resetAllData,
        importAllData,
        backendStatus,
        refreshFromBackend,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
