import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { DEFAULT_ABOUT, DEFAULT_SITE_SETTINGS } from '../data/businessInfo';
import { SERVICES_SEED } from '../data/servicesSeed';
import type {
  AboutContent,
  BlogPost,
  FestivalPost,
  GalleryItem,
  ServiceItem,
  SiteSettings,
} from '../types/models';

export function useAboutContent() {
  const [about, setAbout] = useState<AboutContent>(DEFAULT_ABOUT);
  const [loading, setLoading] = useState<boolean>(Boolean(db));

  const reload = useCallback(async () => {
    if (!db) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const snap = await getDoc(doc(db, 'site_content', 'about'));
      if (snap.exists()) {
        const data = snap.data() as Partial<AboutContent>;
        setAbout({
          aboutGu: data.aboutGu?.trim() || DEFAULT_ABOUT.aboutGu,
          aboutEn: data.aboutEn?.trim() || DEFAULT_ABOUT.aboutEn,
        });
      }
    } catch (err) {
      console.warn('Using fallback About content:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { about, loading, reload };
}

export function useServicesData() {
  const [services, setServices] = useState<ServiceItem[]>(SERVICES_SEED);
  const [loading, setLoading] = useState<boolean>(Boolean(db));

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }
    let active = true;
    (async () => {
      try {
        const q = query(collection(db, 'services'), orderBy('order', 'asc'));
        const snap = await getDocs(q);
        if (!active || snap.empty) return;
        const items = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceItem, 'id'>) }))
          .filter((item) => item.isActive !== false);
        if (items.length > 0) {
          setServices(items);
        }
      } catch (err) {
        console.warn('Using seeded Services:', err);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { services, loading };
}

export function usePostsData(includeUnpublished = false) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState<boolean>(Boolean(db));

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }

    const postsRef = collection(db, 'posts');
    const postsQuery = includeUnpublished
      ? query(postsRef, orderBy('date', 'desc'))
      : query(postsRef, where('isPublished', '==', true), orderBy('date', 'desc'));

    const unsubscribe = onSnapshot(
      postsQuery,
      (snap) => {
        setPosts(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<BlogPost, 'id'>),
          }))
        );
        setLoading(false);
      },
      (err) => {
        console.warn('Failed loading posts:', err);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [includeUnpublished]);

  const reload = useCallback(async () => {
    if (!db) {
      setPosts([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const postsRef = collection(db, 'posts');
      const postsQuery = includeUnpublished
        ? query(postsRef, orderBy('date', 'desc'))
        : query(postsRef, where('isPublished', '==', true), orderBy('date', 'desc'));
      const snap = await getDocs(postsQuery);
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<BlogPost, 'id'>),
      }));
      setPosts(list);
    } catch (err) {
      console.warn('Failed loading posts:', err);
    } finally {
      setLoading(false);
    }
  }, [includeUnpublished]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { posts, loading, reload };
}

export function useSinglePost(id?: string) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(db && id));

  useEffect(() => {
    if (!db || !id) {
      setLoading(false);
      return;
    }
    let active = true;
    (async () => {
      try {
        setLoading(true);
        const snap = await getDoc(doc(db, 'posts', id));
        if (!active) return;
        if (snap.exists()) {
          setPost({ id: snap.id, ...(snap.data() as Omit<BlogPost, 'id'>) });
        } else {
          setPost(null);
        }
      } catch (err) {
        console.warn('Failed loading post:', err);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id]);

  return { post, loading };
}

export function useGalleryData() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(Boolean(db));

  const reload = useCallback(async () => {
    if (!db) {
      setItems([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const q = query(collection(db, 'gallery_items'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setItems(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<GalleryItem, 'id'>),
        }))
      );
    } catch (err) {
      console.warn('Failed loading gallery items:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { items, loading, reload };
}

export function useActiveFestivalPost() {
  const [festival, setFestival] = useState<FestivalPost | null>(null);

  useEffect(() => {
    if (!db) return;
    let active = true;
    (async () => {
      try {
        const q = query(
          collection(db, 'festival_posts'),
          where('isActive', '==', true)
        );
        const snap = await getDocs(q);
        if (!active || snap.empty) return;
        const today = new Date().toISOString().slice(0, 10);
        const valid = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<FestivalPost, 'id'>) }))
          .find((f) => {
            const afterStart = !f.startDate || f.startDate <= today;
            const beforeEnd = !f.endDate || f.endDate >= today;
            return afterStart && beforeEnd;
          });
        setFestival(valid || null);
      } catch {
        // Silent no-op if festival_posts collection does not exist yet
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return festival;
}


export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState<boolean>(Boolean(db));

  const reload = useCallback(async () => {
    if (!db) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const snap = await getDoc(doc(db, 'site_content', 'settings'));
      if (snap.exists()) {
        const data = snap.data() as Partial<SiteSettings>;
        setSettings({
          taglineGu: data.taglineGu?.trim() || DEFAULT_SITE_SETTINGS.taglineGu,
          taglineEn: data.taglineEn?.trim() || DEFAULT_SITE_SETTINGS.taglineEn,
          addressGu: data.addressGu?.trim() || DEFAULT_SITE_SETTINGS.addressGu,
          addressEn: data.addressEn?.trim() || DEFAULT_SITE_SETTINGS.addressEn,
          mapsUrl: data.mapsUrl?.trim() || DEFAULT_SITE_SETTINGS.mapsUrl,
          googleReviewUrl:
            data.googleReviewUrl?.trim() || DEFAULT_SITE_SETTINGS.googleReviewUrl,
          email: data.email?.trim() || DEFAULT_SITE_SETTINGS.email,
          instagramUrl: data.instagramUrl?.trim() || DEFAULT_SITE_SETTINGS.instagramUrl,
          astrologers:
            Array.isArray(data.astrologers) && data.astrologers.length > 0
              ? data.astrologers
              : DEFAULT_SITE_SETTINGS.astrologers,
          banners: Array.isArray(data.banners)
            ? data.banners
            : DEFAULT_SITE_SETTINGS.banners,
        });
      }
    } catch (err) {
      console.warn('Using fallback Site Settings:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { settings, loading, reload };
}
