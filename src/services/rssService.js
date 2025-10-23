import { getFallbackArticles, getFallbackFeedInfo } from './fallbackService';

const parseRSSFeed = (xmlText) => {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
  
  const channel = xmlDoc.querySelector('channel');
  const title = channel?.querySelector('title')?.textContent || 'RSS Feed';
  const description = channel?.querySelector('description')?.textContent || '';
  
  const items = xmlDoc.querySelectorAll('item');
  const articles = Array.from(items).map((item, index) => {
    const title = item.querySelector('title')?.textContent || 'Không có tiêu đề';
    const description = item.querySelector('description')?.textContent || '';
    const link = item.querySelector('link')?.textContent || '#';
    const pubDate = item.querySelector('pubDate')?.textContent || new Date().toISOString();
    const creator = item.querySelector('creator')?.textContent || 'Kenh14';
    
    let image = '';
    const enclosure = item.querySelector('enclosure');
    if (enclosure && enclosure.getAttribute('type')?.startsWith('image/')) {
      image = enclosure.getAttribute('url') || '';
    }
    
    if (!image && description) {
      const imgMatch = description.match(/<img[^>]+src="([^"]+)"/);
      if (imgMatch) {
        image = imgMatch[1];
      }
    }
    
    if (!image) {
      image = '/anhgoc1.jpg';
    }
    
    const readTime = calculateReadTime(description);
    
    return {
      id: `rss-${index}`,
      title: title,
      excerpt: stripHtml(description).substring(0, 150) + '...',
      image: image,
      category: 'Tin tức',
      author: creator,
      publishDate: new Date(pubDate).toISOString().split('T')[0],
      readTime: readTime,
      featured: index < 3,
      content: description,
      link: link
    };
  });
  
  return {
    title: title,
    description: description,
    articles: articles
  };
};

const stripHtml = (html) => {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

const calculateReadTime = (content) => {
  if (!content) return '1 phút';
  
  const textContent = stripHtml(content);
  const wordCount = textContent.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200);
  
  return `${readTime} phút`;
};

export const RSS_FEEDS = {
  home: 'https://kenh14.vn/rss/home.rss',
  star: 'https://kenh14.vn/star.rss',
  'hoi-ban-than-showbiz': 'https://kenh14.vn/rss/star/hoi-ban-than-showbiz.rss',
  'sao-viet': 'https://kenh14.vn/rss/star/sao-viet.rss',
  'tv-show': 'https://kenh14.vn/rss/star/tv-show.rss',
  'hoc-duong': 'https://kenh14.vn/hoc-duong.rss',
  'nhan-vat': 'https://kenh14.vn/rss/hoc-duong/nhan-vat.rss',
  'du-hoc': 'https://kenh14.vn/rss/hoc-duong/du-hoc.rss',
  'ban-tin-46': 'https://kenh14.vn/rss/hoc-duong/ban-tin-46.rss',
  'beauty-fashion': 'https://kenh14.vn/beauty-fashion.rss',
  'star-style': 'https://kenh14.vn/rss/beauty-fashion/star-style.rss',
  'lam-dep': 'https://kenh14.vn/rss/beauty-fashion/lam-dep.rss',
  'thoi-trang': 'https://kenh14.vn/rss/beauty-fashion/thoi-trang.rss',
  cine: 'https://kenh14.vn/cine.rss',
  'phim-chieu-rap': 'https://kenh14.vn/rss/cine/phim-chieu-rap.rss',
  'phim-viet-nam': 'https://kenh14.vn/rss/cine/phim-viet-nam.rss',
  'series-truyen-hinh': 'https://kenh14.vn/rss/cine/series-truyen-hinh.rss',
  'hoa-ngu-han-quoc': 'https://kenh14.vn/rss/cine/hoa-ngu-han-quoc.rss',
  musik: 'https://kenh14.vn/musik.rss',
  'the-gioi-do-day': 'https://kenh14.vn/the-gioi-do-day.rss',
  'doi-song': 'https://kenh14.vn/doi-song.rss',
  'tek-life': 'https://kenh14.vn/tek-life.rss',
  'money-z': 'https://kenh14.vn/money-z.rss',
  'xem-mua-luon': 'https://kenh14.vn/xem-mua-luon.rss',
  sport: 'https://kenh14.vn/sport.rss',
  'an-quay-di': 'https://kenh14.vn/an-quay-di.rss',
  'xa-hoi': 'https://kenh14.vn/xa-hoi.rss',
  'suc-khoe': 'https://kenh14.vn/suc-khoe.rss',
  'xem-an-choi': 'https://kenh14.vn/xem-an-choi.rss'
};

export const fetchRSSFeed = async (feedKey) => {
  try {
    const feedUrl = RSS_FEEDS[feedKey];
    if (!feedUrl) {
      throw new Error(`RSS feed not found for key: ${feedKey}`);
    }

    const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(feedUrl)}`;
    
    console.log('Fetching RSS feed:', feedUrl);
    
    const response = await fetch(proxyUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/rss+xml, application/xml, text/xml',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const xmlText = await response.text();
    const feedData = parseRSSFeed(xmlText);
    
    const category = getCategoryFromFeed(feedKey);
    feedData.articles = feedData.articles.map(article => ({
      ...article,
      category: category
    }));

    return feedData;
  } catch (error) {
    console.error('Error fetching RSS feed:', error);
    console.log('Using fallback data for category:', feedKey);
    
    const fallbackInfo = getFallbackFeedInfo(feedKey);
    return {
      title: fallbackInfo.title,
      description: fallbackInfo.description,
      articles: getFallbackArticles()
    };
  }
};

export const fetchMultipleRSSFeeds = async (feedKeys) => {
  try {
    const promises = feedKeys.map(key => fetchRSSFeed(key));
    const results = await Promise.allSettled(promises);
    
    const successfulFeeds = results
      .filter(result => result.status === 'fulfilled')
      .map(result => result.value);
    
    const failedFeeds = results
      .filter(result => result.status === 'rejected')
      .map(result => result.reason);

    if (failedFeeds.length > 0) {
      console.warn('Some RSS feeds failed to load:', failedFeeds);
    }

    return successfulFeeds;
  } catch (error) {
    console.error('Error fetching multiple RSS feeds:', error);
    throw error;
  }
};

export const fetchAllArticles = async () => {
  try {
    const mainFeeds = ['home', 'star', 'cine', 'beauty-fashion', 'doi-song', 'xa-hoi', 'suc-khoe', 'tek-life', 'hoc-duong'];
    const feeds = await fetchMultipleRSSFeeds(mainFeeds);
    
    let allArticles = [];
    feeds.forEach(feed => {
      allArticles = allArticles.concat(feed.articles);
    });

    allArticles.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));

    return allArticles;
  } catch (error) {
    console.error('Error fetching all articles:', error);
    console.log('Using fallback data for all articles');
    
    return getFallbackArticles();
  }
};

const getCategoryFromFeed = (feedKey) => {
  const categoryMap = {
    'home': 'Trang chủ',
    'star': 'Star',
    'hoi-ban-than-showbiz': 'Star',
    'sao-viet': 'Star',
    'tv-show': 'Star',
    'hoc-duong': 'Học đường',
    'nhan-vat': 'Học đường',
    'du-hoc': 'Học đường',
    'ban-tin-46': 'Học đường',
    'beauty-fashion': 'Beauty & Fashion',
    'star-style': 'Beauty & Fashion',
    'lam-dep': 'Beauty & Fashion',
    'thoi-trang': 'Beauty & Fashion',
    'cine': 'Ciné',
    'phim-chieu-rap': 'Ciné',
    'phim-viet-nam': 'Ciné',
    'series-truyen-hinh': 'Ciné',
    'hoa-ngu-han-quoc': 'Ciné',
    'musik': 'Musik',
    'the-gioi-do-day': 'Thế giới đó đây',
    'doi-song': 'Đời sống',
    'tek-life': 'Tek-life',
    'money-z': 'Money-Z',
    'xem-mua-luon': 'Xem Mua Luôn',
    'sport': 'Sport',
    'an-quay-di': 'Ăn - Quẩy - Đi',
    'xa-hoi': 'Xã hội',
    'suc-khoe': 'Sức khỏe',
    'xem-an-choi': 'Xem Ăn Chơi'
  };
  
  return categoryMap[feedKey] || 'Khác';
};

