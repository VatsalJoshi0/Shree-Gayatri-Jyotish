import { useEffect, useState } from 'react';
import {
  FileText,
  Images,
  LogOut,
  QrCode,
  SlidersHorizontal,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { computePhotoUsage } from '../config/limits';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useGalleryData, usePostsData } from '../hooks/useFirestoreData';
import { AdminLogin } from '../components/admin/AdminLogin';
import { StorageQuotaBar } from '../components/admin/StorageQuotaBar';
import { TabAboutEditor } from '../components/admin/TabAboutEditor';
import { TabGalleryManager } from '../components/admin/TabGalleryManager';
import { TabPostsManager } from '../components/admin/TabPostsManager';
import { TabQrTools } from '../components/admin/TabQrTools';
import { TabSiteSettings } from '../components/admin/TabSiteSettings';

type AdminTab = 'about' | 'posts' | 'gallery' | 'settings' | 'qr';

export function AdminPage() {
  const { user, loading, logout } = useAuth();
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<AdminTab>('posts');

  const { posts, reload: reloadPosts } = usePostsData(true);
  const { items: galleryItems, reload: reloadGallery } = useGalleryData();
  const quota = computePhotoUsage(posts, galleryItems);

  const [warningDismissed, setWarningDismissed] = useState(false);
  const [showWarningPopup, setShowWarningPopup] = useState(false);

  useEffect(() => {
    if (quota.isWarning && !warningDismissed) {
      setShowWarningPopup(true);
    }
  }, [quota.isWarning, warningDismissed]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-maroon font-semibold">
        {lang === 'gu' ? 'લોડ થઈ રહ્યું છે...' : 'Loading Admin Panel...'}
      </div>
    );
  }

  if (!user) {
    return <AdminLogin />;
  }

  const tabs: Array<{
    id: AdminTab;
    labelGu: string;
    labelEn: string;
    icon: typeof FileText;
  }> = [
    { id: 'posts', labelGu: 'કાર્યો / બ્લોગ', labelEn: 'Posts', icon: FileText },
    { id: 'gallery', labelGu: 'ગેલેરી', labelEn: 'Gallery', icon: Images },
    { id: 'about', labelGu: 'અમારા વિશે', labelEn: 'About', icon: UserCheck },
    { id: 'settings', labelGu: 'સાઇટ / બેનર', labelEn: 'Site & Banners', icon: SlidersHorizontal },
    { id: 'qr', labelGu: 'QR અને ટૂલ્સ', labelEn: 'QR & Tools', icon: QrCode },
  ];

  const handleDataChanged = async () => {
    await Promise.all([reloadPosts(), reloadGallery()]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8 space-y-5 pb-16">
      {/* Admin Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg sm:text-xl font-semibold text-maroon">
            {lang === 'gu' ? 'એડમિન ડેશબોર્ડ' : 'Admin Dashboard'}
          </h1>
          <p className="text-xs text-stone-500">{user.email}</p>
        </div>

        <button
          type="button"
          onClick={() => void logout()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
        >
          <LogOut className="h-4 w-4" />
          <span>{lang === 'gu' ? 'લૉગ આઉટ' : 'Sign Out'}</span>
        </button>
      </div>

      {/* Mobile App Shortcut Tip */}
      <div className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-ivory-warm px-4 py-2.5 text-xs text-stone-700">
        <Smartphone className="h-4 w-4 text-saffron shrink-0" />
        <span>
          {lang === 'gu'
            ? 'ટિપ: ફોનના બ્રાઉઝરમાં ⋮ મેનુ ખોલી "Add to Home screen" કરવાથી આ પેનલ સીધી એપની જેમ ખુલશે.'
            : 'Tip: Tap browser menu ⋮ -> "Add to Home screen" to pin this Admin Panel like an app.'}
        </span>
      </div>

      {/* Live 150-Photo Quota Progress Bar + 75% Popup */}
      <StorageQuotaBar
        quota={quota}
        showWarningPopup={showWarningPopup}
        onDismissWarning={() => {
          setShowWarningPopup(false);
          setWarningDismissed(true);
        }}
        onManagePosts={() => setActiveTab('posts')}
      />

      {/* Mobile-First Large Tab Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-2xl px-3 py-3 text-xs sm:text-sm font-semibold transition-all border ${
                active
                  ? 'bg-maroon text-white border-maroon shadow-sm'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-maroon'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{lang === 'gu' ? tab.labelGu : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div className="rounded-3xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm">
        {activeTab === 'about' && <TabAboutEditor />}
        {activeTab === 'posts' && (
          <TabPostsManager quota={quota} onDataChanged={handleDataChanged} />
        )}
        {activeTab === 'gallery' && (
          <TabGalleryManager quota={quota} onDataChanged={handleDataChanged} />
        )}
        {activeTab === 'settings' && <TabSiteSettings />}
        {activeTab === 'qr' && <TabQrTools />}
      </div>
    </div>
  );
}
