import type { MetadataRoute } from 'next';
import { supabase } from '@/libs/supabase';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://autohub.co.th';

  // Fetch all available car slugs
  const { data: cars } = await supabase
    .from('cars')
    .select('slug, updated_at, created_at')
    .in('status', ['available', 'reserved']);

  const carEntries = (cars || []).map((car) => ({
    url: `${baseUrl}/cars/${car.slug}`,
    lastModified: car.updated_at || car.created_at,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/financing`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...carEntries,
  ];
}
