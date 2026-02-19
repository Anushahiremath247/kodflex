// Utility functions for image handling
export const getFallbackImageUrl = (title: string, size: 'poster' | 'backdrop' = 'poster') => {
  const dimensions = size === 'poster' ? '300x450' : '1280x720';
  const encodedTitle = encodeURIComponent(title);
  return `https://via.placeholder.com/${dimensions}/141414/ffffff?text=${encodedTitle}`;
};

export const getTMDBImageUrl = (path: string | null, size: string = 'w500') => {
  if (!path) {
    return getFallbackImageUrl('No Image');
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>, fallbackTitle: string) => {
  const target = event.target as HTMLImageElement;
  target.src = getFallbackImageUrl(fallbackTitle);
  target.onerror = null; // Prevent infinite loop
};
