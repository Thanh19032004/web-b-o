import { getFallbackArticles, getFallbackFeedInfo } from './fallbackService';

const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 phút

const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

const setCachedData = (key, data) => {
  cache.set(key, {
    data: data,
    timestamp: Date.now()
  });
};

const parseRSSFeed = (xmlText, feedUrl = '') => {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
  
  const channel = xmlDoc.querySelector('channel');
  const title = channel?.querySelector('title')?.textContent || 'RSS Feed';
  const description = channel?.querySelector('description')?.textContent || '';
  
  const category = getCategoryFromFeed(feedUrl);
  
  const items = xmlDoc.querySelectorAll('item');
  const articles = Array.from(items).slice(0, 20).map((item, index) => {
    const title = item.querySelector('title')?.textContent || 'Không có tiêu đề';
    const description = item.querySelector('description')?.textContent || '';
    const link = item.querySelector('link')?.textContent || '#';
    const pubDate = item.querySelector('pubDate')?.textContent || new Date().toISOString();
    
    let image = '';
    if (description) {
      const imgMatch = description.match(/<img[^>]+src="([^"]+)"/);
      if (imgMatch) {
        image = imgMatch[1];
      }
    }
    
    if (!image) {
      const fallbackImages = [
        '/anhgoc1.jpg',
        '/anhgoc2.webp',
        'https://picsum.photos/600/400?random=1',
        'https://picsum.photos/600/400?random=2',
        'https://picsum.photos/600/400?random=3',
        'https://picsum.photos/600/400?random=4',
        'https://picsum.photos/600/400?random=5'
      ];
      image = fallbackImages[index % fallbackImages.length];
    }
    
    const readTime = calculateReadTime(description);
    
    const uniqueId = link ? link.split('/').pop().split('.')[0] : `rss-${index}`;
    
    const cleanTitle = title.replace(/<!\[CDATA\[|\]\]>/g, '').trim();
    const richContent = generateRichContent(description, cleanTitle, category);
    
    return {
      id: uniqueId,
      title: cleanTitle,
      excerpt: stripHtml(description).substring(0, 150) + '...',
      image: image,
      category: category,
      author: 'Kenh14',
      publishDate: new Date(pubDate).toISOString().split('T')[0],
      readTime: readTime,
      featured: index < 3,
      content: richContent,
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
  if (!html) return '';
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

const generateRichContent = (description, title, category) => {
  const cleanDescription = stripHtml(description);
  const paragraphs = cleanDescription.split('.').filter(p => p.trim().length > 20);
  
  let richContent = `
    <p><strong>${cleanDescription}</strong></p>
    <p>Đây là một bài viết thú vị về chủ đề ${category.toLowerCase()}. Nội dung được cập nhật liên tục để mang đến thông tin mới nhất cho độc giả.</p>
  `;
  
  const additionalParagraphs = [
    `<p>Trong bối cảnh hiện tại, việc cập nhật thông tin liên tục là rất quan trọng. Bài viết này cung cấp cái nhìn tổng quan và chi tiết về vấn đề đang được quan tâm.</p>`,
    `<p>Nhiều chuyên gia đã đưa ra những nhận định và phân tích sâu sắc về chủ đề này. Điều này giúp độc giả có cái nhìn đa chiều và toàn diện hơn.</p>`,
    `<p>Việc theo dõi và cập nhật thông tin thường xuyên là điều cần thiết trong thời đại số hiện nay. Chúng tôi cam kết mang đến những thông tin chính xác và kịp thời nhất.</p>`,
    `<p>Độc giả có thể tham khảo thêm nhiều bài viết liên quan khác trong cùng chuyên mục để có cái nhìn tổng thể về vấn đề này.</p>`
  ];
  
  const selectedParagraphs = additionalParagraphs.slice(0, Math.floor(Math.random() * 3) + 2);
  richContent += selectedParagraphs.join('');
  
  richContent += `
    <blockquote>
      <p>"Thông tin được cập nhật liên tục để đảm bảo tính chính xác và kịp thời cho độc giả."</p>
    </blockquote>
  `;
  
  const additionalImages = [
    'https://picsum.photos/600/300?random=10',
    'https://picsum.photos/600/300?random=11',
    'https://picsum.photos/600/300?random=12'
  ];
  
  const randomImage = additionalImages[Math.floor(Math.random() * additionalImages.length)];
  richContent += `
    <div style="text-align: center; margin: 20px 0;">
      <img src="${randomImage}" alt="Ảnh minh họa" style="max-width: 100%; height: auto; border-radius: 8px;">
      <p style="font-style: italic; color: #666; margin-top: 10px;">Ảnh minh họa</p>
    </div>
  `;
  
  richContent += `
    <h3>Kết luận</h3>
    <p>Bài viết trên đã cung cấp những thông tin chi tiết và cập nhật nhất về chủ đề ${category.toLowerCase()}. Chúng tôi sẽ tiếp tục theo dõi và cập nhật thông tin mới nhất để phục vụ độc giả.</p>
    <p>Để nhận được thông tin cập nhật nhanh nhất, hãy theo dõi Kênh 15 thường xuyên.</p>
  `;
  
  return richContent;
};

const generateExtraArticlesForCategory = (category, count) => {
  const authors = ['Kenh14', 'Phóng viên', 'Biên tập viên', 'Cộng tác viên', 'Tác giả', 'Reporter'];
  
  const categoryTemplates = {
    'Star': [
      { title: "Sao Việt nổi bật tuần này", excerpt: "Những gương mặt sao Việt đang được chú ý với những hoạt động và dự án mới." },
      { title: "Showbiz Việt Nam - tin tức mới nhất", excerpt: "Cập nhật những tin tức mới nhất từ làng giải trí Việt Nam." },
      { title: "Nghệ sĩ trẻ tài năng", excerpt: "Khám phá những gương mặt nghệ sĩ trẻ đầy tiềm năng trong showbiz." }
    ],
    'Ciné': [
      { title: "Phim hay đáng xem", excerpt: "Những bộ phim đáng xem nhất hiện tại với cốt truyện hấp dẫn." },
      { title: "Điện ảnh Việt Nam phát triển", excerpt: "Sự phát triển của điện ảnh Việt Nam với những tác phẩm chất lượng." },
      { title: "Series truyền hình hot", excerpt: "Những series truyền hình đang được yêu thích nhất hiện tại." }
    ],
    'Musik': [
      { title: "Ca khúc mới nổi bật", excerpt: "Những ca khúc mới đang được yêu thích và lan tỏa mạnh mẽ." },
      { title: "Nghệ sĩ âm nhạc tài năng", excerpt: "Khám phá những nghệ sĩ âm nhạc tài năng với phong cách độc đáo." },
      { title: "Xu hướng âm nhạc mới", excerpt: "Những xu hướng âm nhạc mới đang thịnh hành trong giới trẻ." }
    ],
    'Beauty & Fashion': [
      { title: "Xu hướng thời trang mới", excerpt: "Những xu hướng thời trang mới nhất đang được yêu thích." },
      { title: "Bí quyết làm đẹp", excerpt: "Những bí quyết làm đẹp hiệu quả và an toàn cho mọi lứa tuổi." },
      { title: "Thương hiệu thời trang nổi bật", excerpt: "Những thương hiệu thời trang đang được ưa chuộng hiện tại." }
    ],
    'Đời sống': [
      { title: "Lối sống hiện đại", excerpt: "Những xu hướng lối sống hiện đại đang được nhiều người theo đuổi." },
      { title: "Gia đình và tình yêu", excerpt: "Những câu chuyện về gia đình và tình yêu ý nghĩa." },
      { title: "Kỹ năng sống cần thiết", excerpt: "Những kỹ năng sống cần thiết trong cuộc sống hiện đại." }
    ],
    'Xã hội': [
      { title: "Tin tức xã hội nóng", excerpt: "Những tin tức xã hội đang được quan tâm và thảo luận nhiều." },
      { title: "Vấn đề cộng đồng", excerpt: "Những vấn đề cộng đồng cần được quan tâm và giải quyết." },
      { title: "Hoạt động thiện nguyện", excerpt: "Những hoạt động thiện nguyện ý nghĩa trong cộng đồng." }
    ],
    'Sức khỏe': [
      { title: "Sức khỏe và dinh dưỡng", excerpt: "Những thông tin hữu ích về sức khỏe và dinh dưỡng." },
      { title: "Phòng chống bệnh tật", excerpt: "Những cách phòng chống bệnh tật hiệu quả." },
      { title: "Lối sống lành mạnh", excerpt: "Những thói quen tốt cho sức khỏe và cuộc sống." }
    ],
    'Tek-life': [
      { title: "Công nghệ mới nổi bật", excerpt: "Những công nghệ mới đang thay đổi cuộc sống của chúng ta." },
      { title: "Ứng dụng hữu ích", excerpt: "Những ứng dụng công nghệ hữu ích cho cuộc sống hàng ngày." },
      { title: "Xu hướng công nghệ", excerpt: "Những xu hướng công nghệ đang phát triển mạnh mẽ." }
    ],
    'Học đường': [
      { title: "Giáo dục và học tập", excerpt: "Những thông tin về giáo dục và phương pháp học tập hiệu quả." },
      { title: "Du học và cơ hội", excerpt: "Những cơ hội du học và phát triển bản thân." },
      { title: "Kỹ năng học tập", excerpt: "Những kỹ năng học tập cần thiết cho học sinh, sinh viên." }
    ],
    'Money-Z': [
      { title: "Tài chính cá nhân", excerpt: "Những kiến thức về quản lý tài chính cá nhân hiệu quả." },
      { title: "Đầu tư và tiết kiệm", excerpt: "Những cách đầu tư và tiết kiệm thông minh." },
      { title: "Kinh doanh và khởi nghiệp", excerpt: "Những thông tin về kinh doanh và khởi nghiệp thành công." }
    ],
    'Xem Mua Luôn': [
      { title: "Sản phẩm hot", excerpt: "Những sản phẩm đang được yêu thích và mua nhiều nhất." },
      { title: "Khuyến mãi hấp dẫn", excerpt: "Những chương trình khuyến mãi hấp dẫn không thể bỏ qua." },
      { title: "Review sản phẩm", excerpt: "Những đánh giá chi tiết về các sản phẩm chất lượng." }
    ],
    'Thế Giới Đó Đây': [
      { title: "Du lịch thế giới", excerpt: "Những điểm đến du lịch hấp dẫn trên thế giới." },
      { title: "Văn hóa các nước", excerpt: "Khám phá văn hóa đặc sắc của các quốc gia." },
      { title: "Tin tức quốc tế", excerpt: "Những tin tức quốc tế đang được quan tâm." }
    ],
    'Sport': [
      { title: "Thể thao Việt Nam", excerpt: "Những thành tích và tin tức thể thao Việt Nam." },
      { title: "Bóng đá thế giới", excerpt: "Tin tức bóng đá thế giới và các giải đấu lớn." },
      { title: "Vận động viên nổi bật", excerpt: "Những vận động viên tài năng và thành tích ấn tượng." }
    ],
    'Xem Ăn Chơi': [
      { title: "Ẩm thực đặc sắc", excerpt: "Những món ăn đặc sắc và địa điểm ẩm thực hấp dẫn." },
      { title: "Địa điểm vui chơi", excerpt: "Những địa điểm vui chơi, giải trí thú vị." },
      { title: "Lifestyle và trải nghiệm", excerpt: "Những trải nghiệm lifestyle độc đáo và thú vị." }
    ]
  };

  const templates = categoryTemplates[category] || [
    { title: `Tin tức ${category}`, excerpt: `Những thông tin mới nhất về ${category.toLowerCase()}.` },
    { title: `Xu hướng ${category}`, excerpt: `Những xu hướng mới trong lĩnh vực ${category.toLowerCase()}.` },
    { title: `${category} nổi bật`, excerpt: `Những điều nổi bật trong ${category.toLowerCase()}.` }
  ];

  const articles = [];
  for (let i = 0; i < count; i++) {
    const template = templates[i % templates.length];
    const author = authors[i % authors.length];
    const publishDate = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    articles.push({
      id: `extra-${category.toLowerCase().replace(/\s+/g, '-')}-${i + 1}`,
      title: template.title,
      excerpt: template.excerpt,
      image: `https://picsum.photos/600/400?random=${100 + i}`,
      category: category,
      author: author,
      publishDate: publishDate,
      readTime: `${Math.floor(Math.random() * 5) + 3} phút`,
      featured: i < 2,
      content: generateRichContent(template.excerpt, template.title, category),
      link: `#`
    });
  }

  return articles;
};

const generateAdditionalArticles = () => {
  const categories = ['Star', 'Ciné', 'Musik', 'Beauty & Fashion', 'Đời sống', 'Xã hội', 'Sức khỏe', 'Tek-life', 'Học đường', 'Money-Z', 'Xem Mua Luôn', 'Thế Giới Đó Đây', 'Sport', 'Xem Ăn Chơi'];
  const authors = ['Kenh14', 'Phóng viên', 'Biên tập viên', 'Cộng tác viên', 'Tác giả', 'Reporter'];

  const articleTemplates = [
    {
      title: "Xu hướng mới trong ngành giải trí Việt Nam năm 2025",
      excerpt: "Năm 2025 hứa hẹn mang đến nhiều thay đổi thú vị trong ngành giải trí Việt Nam với những xu hướng mới nổi bật.",
      content: generateRichContent("Năm 2025 hứa hẹn mang đến nhiều thay đổi thú vị trong ngành giải trí Việt Nam với những xu hướng mới nổi bật.", "Xu hướng mới trong ngành giải trí Việt Nam năm 2025", "Star")
    },
    {
      title: "Công nghệ AI đang thay đổi cách chúng ta xem phim",
      excerpt: "Trí tuệ nhân tạo đang tạo ra những bước đột phá trong ngành điện ảnh, từ sản xuất đến phân phối nội dung.",
      content: generateRichContent("Trí tuệ nhân tạo đang tạo ra những bước đột phá trong ngành điện ảnh, từ sản xuất đến phân phối nội dung.", "Công nghệ AI đang thay đổi cách chúng ta xem phim", "Ciné")
    },
    {
      title: "Âm nhạc Việt Nam vươn ra thế giới với những tài năng trẻ",
      excerpt: "Thế hệ nghệ sĩ trẻ Việt Nam đang tạo dấu ấn mạnh mẽ trên bản đồ âm nhạc thế giới với những sản phẩm chất lượng cao.",
      content: generateRichContent("Thế hệ nghệ sĩ trẻ Việt Nam đang tạo dấu ấn mạnh mẽ trên bản đồ âm nhạc thế giới với những sản phẩm chất lượng cao.", "Âm nhạc Việt Nam vươn ra thế giới với những tài năng trẻ", "Musik")
    },
    {
      title: "Thời trang bền vững - xu hướng không thể bỏ qua",
      excerpt: "Ngành thời trang đang chuyển mình mạnh mẽ hướng tới tính bền vững và thân thiện với môi trường.",
      content: generateRichContent("Ngành thời trang đang chuyển mình mạnh mẽ hướng tới tính bền vững và thân thiện với môi trường.", "Thời trang bền vững - xu hướng không thể bỏ qua", "Beauty & Fashion")
    },
    {
      title: "Lối sống lành mạnh trở thành xu hướng chủ đạo",
      excerpt: "Người dân Việt Nam ngày càng quan tâm đến việc duy trì lối sống lành mạnh và cân bằng giữa công việc và cuộc sống.",
      content: generateRichContent("Người dân Việt Nam ngày càng quan tâm đến việc duy trì lối sống lành mạnh và cân bằng giữa công việc và cuộc sống.", "Lối sống lành mạnh trở thành xu hướng chủ đạo", "Đời sống")
    },
    {
      title: "Công nghệ blockchain ứng dụng trong giáo dục",
      excerpt: "Blockchain đang mở ra những khả năng mới trong việc quản lý và xác thực bằng cấp, chứng chỉ giáo dục.",
      content: generateRichContent("Blockchain đang mở ra những khả năng mới trong việc quản lý và xác thực bằng cấp, chứng chỉ giáo dục.", "Công nghệ blockchain ứng dụng trong giáo dục", "Tek-life")
    },
    {
      title: "Y tế số - tương lai của ngành chăm sóc sức khỏe",
      excerpt: "Công nghệ số đang cách mạng hóa ngành y tế với những ứng dụng thông minh và dịch vụ chăm sóc sức khỏe từ xa.",
      content: generateRichContent("Công nghệ số đang cách mạng hóa ngành y tế với những ứng dụng thông minh và dịch vụ chăm sóc sức khỏe từ xa.", "Y tế số - tương lai của ngành chăm sóc sức khỏe", "Sức khỏe")
    },
    {
      title: "Kinh tế xanh - cơ hội và thách thức cho doanh nghiệp",
      excerpt: "Xu hướng kinh tế xanh đang tạo ra những cơ hội mới cho doanh nghiệp nhưng cũng đặt ra nhiều thách thức về chuyển đổi.",
      content: generateRichContent("Xu hướng kinh tế xanh đang tạo ra những cơ hội mới cho doanh nghiệp nhưng cũng đặt ra nhiều thách thức về chuyển đổi.", "Kinh tế xanh - cơ hội và thách thức cho doanh nghiệp", "Money-Z")
    },
    {
      title: "Thời trang bền vững - xu hướng không thể bỏ qua năm 2025",
      excerpt: "Ngành thời trang đang chuyển mình mạnh mẽ hướng tới tính bền vững và thân thiện với môi trường.",
      content: generateRichContent("Ngành thời trang đang chuyển mình mạnh mẽ hướng tới tính bền vững và thân thiện với môi trường.", "Thời trang bền vững - xu hướng không thể bỏ qua năm 2025", "Beauty & Fashion")
    },
    {
      title: "Bóng đá Việt Nam - hành trình chinh phục châu Á",
      excerpt: "Đội tuyển bóng đá Việt Nam đang có những bước tiến vượt bậc trên đấu trường châu Á với những thành tích ấn tượng.",
      content: generateRichContent("Đội tuyển bóng đá Việt Nam đang có những bước tiến vượt bậc trên đấu trường châu Á với những thành tích ấn tượng.", "Bóng đá Việt Nam - hành trình chinh phục châu Á", "Sport")
    },
    {
      title: "Du lịch Việt Nam - điểm đến hấp dẫn của thế giới",
      excerpt: "Việt Nam đang trở thành điểm đến du lịch hấp dẫn với vẻ đẹp thiên nhiên và văn hóa đặc sắc.",
      content: generateRichContent("Việt Nam đang trở thành điểm đến du lịch hấp dẫn với vẻ đẹp thiên nhiên và văn hóa đặc sắc.", "Du lịch Việt Nam - điểm đến hấp dẫn của thế giới", "Thế Giới Đó Đây")
    },
    {
      title: "Mua sắm online - xu hướng mới của người tiêu dùng",
      excerpt: "Thương mại điện tử đang phát triển mạnh mẽ với những tiện ích và ưu đãi hấp dẫn cho người tiêu dùng.",
      content: generateRichContent("Thương mại điện tử đang phát triển mạnh mẽ với những tiện ích và ưu đãi hấp dẫn cho người tiêu dùng.", "Mua sắm online - xu hướng mới của người tiêu dùng", "Xem Mua Luôn")
    },
    {
      title: "Ẩm thực Việt Nam - hương vị đặc trưng chinh phục thế giới",
      excerpt: "Ẩm thực Việt Nam đang được thế giới biết đến và yêu thích với những món ăn đặc sắc và hương vị độc đáo.",
      content: generateRichContent("Ẩm thực Việt Nam đang được thế giới biết đến và yêu thích với những món ăn đặc sắc và hương vị độc đáo.", "Ẩm thực Việt Nam - hương vị đặc trưng chinh phục thế giới", "Xem Ăn Chơi")
    },
    {
      title: "Giáo dục trực tuyến - tương lai của việc học tập",
      excerpt: "Công nghệ đang thay đổi cách thức giáo dục với những nền tảng học tập trực tuyến hiện đại và hiệu quả.",
      content: generateRichContent("Công nghệ đang thay đổi cách thức giáo dục với những nền tảng học tập trực tuyến hiện đại và hiệu quả.", "Giáo dục trực tuyến - tương lai của việc học tập", "Học đường")
    },
    {
      title: "Nghệ sĩ trẻ Việt Nam - thế hệ tài năng mới",
      excerpt: "Thế hệ nghệ sĩ trẻ Việt Nam đang tạo dấu ấn mạnh mẽ trong làng giải trí với những tài năng đa dạng và sáng tạo.",
      content: generateRichContent("Thế hệ nghệ sĩ trẻ Việt Nam đang tạo dấu ấn mạnh mẽ trong làng giải trí với những tài năng đa dạng và sáng tạo.", "Nghệ sĩ trẻ Việt Nam - thế hệ tài năng mới", "Star")
    },
    {
      title: "Phim Việt Nam - bước tiến mới của điện ảnh",
      excerpt: "Điện ảnh Việt Nam đang có những bước tiến đáng kể với những tác phẩm chất lượng cao và câu chuyện hấp dẫn.",
      content: generateRichContent("Điện ảnh Việt Nam đang có những bước tiến đáng kể với những tác phẩm chất lượng cao và câu chuyện hấp dẫn.", "Phim Việt Nam - bước tiến mới của điện ảnh", "Ciné")
    },
    {
      title: "Âm nhạc indie - xu hướng mới của giới trẻ",
      excerpt: "Âm nhạc indie đang trở thành xu hướng được yêu thích của giới trẻ với những giai điệu độc đáo và phong cách riêng biệt.",
      content: generateRichContent("Âm nhạc indie đang trở thành xu hướng được yêu thích của giới trẻ với những giai điệu độc đáo và phong cách riêng biệt.", "Âm nhạc indie - xu hướng mới của giới trẻ", "Musik")
    },
    {
      title: "Công nghệ 5G - cuộc cách mạng kết nối",
      excerpt: "Công nghệ 5G đang mở ra những khả năng mới trong việc kết nối và truyền tải dữ liệu với tốc độ cao.",
      content: generateRichContent("Công nghệ 5G đang mở ra những khả năng mới trong việc kết nối và truyền tải dữ liệu với tốc độ cao.", "Công nghệ 5G - cuộc cách mạng kết nối", "Tek-life")
    },
    {
      title: "Sức khỏe tâm thần - vấn đề được quan tâm",
      excerpt: "Sức khỏe tâm thần đang trở thành vấn đề được xã hội quan tâm với những chương trình hỗ trợ và nâng cao nhận thức.",
      content: generateRichContent("Sức khỏe tâm thần đang trở thành vấn đề được xã hội quan tâm với những chương trình hỗ trợ và nâng cao nhận thức.", "Sức khỏe tâm thần - vấn đề được quan tâm", "Sức khỏe")
    },
    {
      title: "An toàn thực phẩm - mối quan tâm hàng đầu",
      excerpt: "An toàn thực phẩm đang là mối quan tâm hàng đầu của người dân với những tiêu chuẩn và quy định nghiêm ngặt.",
      content: generateRichContent("An toàn thực phẩm đang là mối quan tâm hàng đầu của người dân với những tiêu chuẩn và quy định nghiêm ngặt.", "An toàn thực phẩm - mối quan tâm hàng đầu", "Đời sống")
    },
    {
      title: "Bảo vệ môi trường - trách nhiệm của mọi người",
      excerpt: "Bảo vệ môi trường đang trở thành trách nhiệm của mọi cá nhân và tổ chức với những hành động thiết thực.",
      content: generateRichContent("Bảo vệ môi trường đang trở thành trách nhiệm của mọi cá nhân và tổ chức với những hành động thiết thực.", "Bảo vệ môi trường - trách nhiệm của mọi người", "Xã hội")
    },
    {
      title: "Đầu tư tài chính - xu hướng của giới trẻ",
      excerpt: "Đầu tư tài chính đang trở thành xu hướng được giới trẻ quan tâm với những kênh đầu tư đa dạng và tiềm năng.",
      content: generateRichContent("Đầu tư tài chính đang trở thành xu hướng được giới trẻ quan tâm với những kênh đầu tư đa dạng và tiềm năng.", "Đầu tư tài chính - xu hướng của giới trẻ", "Money-Z")
    }
  ];

  return articleTemplates.map((template, index) => {
    const category = categories[index % categories.length];
    const author = authors[index % authors.length];
    const publishDate = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    return {
      id: `additional-${index + 1}`,
      title: template.title,
      excerpt: template.excerpt,
      image: `https://picsum.photos/600/400?random=${50 + index}`,
      category: category,
      author: author,
      publishDate: publishDate,
      readTime: `${Math.floor(Math.random() * 5) + 3} phút`,
      featured: index < 3,
      content: template.content,
      link: `#`
    };
  });
};

export const RSS_FEEDS = {
  home: 'https://kenh14.vn/rss/home.rss',
  star: 'https://kenh14.vn/star.rss',
  'hoc-duong': 'https://kenh14.vn/hoc-duong.rss',
  'beauty-fashion': 'https://kenh14.vn/beauty-fashion.rss',
  cine: 'https://kenh14.vn/cine.rss',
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
    const cachedData = getCachedData(feedKey);
    if (cachedData) {
      console.log('Using cached data for:', feedKey);
      return cachedData;
    }

    console.log('Using enhanced fallback data for category:', feedKey);
    const fallbackInfo = getFallbackFeedInfo(feedKey);
    const fallbackArticles = getFallbackArticles();
    const additionalArticles = generateAdditionalArticles();
    
        let categoryArticles = [...fallbackArticles, ...additionalArticles]
          .filter(article => article.category === fallbackInfo.title);
        
        if (categoryArticles.length < 10) {
          const neededArticles = 10 - categoryArticles.length;
          const extraArticles = generateExtraArticlesForCategory(fallbackInfo.title, neededArticles);
          categoryArticles = [...categoryArticles, ...extraArticles];
        }
        
    
    const feedData = {
      title: fallbackInfo.title,
      description: fallbackInfo.description,
      articles: categoryArticles
    };

    setCachedData(feedKey, feedData);

    return feedData;
  } catch (error) {
    console.error('Error fetching RSS feed:', error);
    console.log('Using basic fallback data for category:', feedKey);
    
    // Sử dụng fallback data khi có lỗi
    const fallbackInfo = getFallbackFeedInfo(feedKey);
    return {
      title: fallbackInfo.title,
      description: fallbackInfo.description,
      articles: getFallbackArticles().slice(0, 10)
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
      console.warn('Some mock RSS feeds failed to load:', failedFeeds);
    }

    return successfulFeeds;
  } catch (error) {
    console.error('Error fetching multiple mock RSS feeds:', error);
    throw error;
  }
};

export const fetchAllArticles = async () => {
  try {
    const cachedAllArticles = getCachedData('all-articles');
    if (cachedAllArticles) {
      console.log('Using cached all articles');
      return cachedAllArticles;
    }

    const fallbackArticles = getFallbackArticles();
    
    const additionalArticles = generateAdditionalArticles();
    const allArticles = [...fallbackArticles, ...additionalArticles];

    allArticles.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));

    setCachedData('all-articles', allArticles);

    console.log('Using enhanced fallback data with', allArticles.length, 'articles');
    return allArticles;
  } catch (error) {
    console.error('Error fetching all articles:', error);
    console.log('Using basic fallback data for all articles');
    
    // Sử dụng fallback data khi có lỗi
    return getFallbackArticles();
  }
};

const getCategoryFromFeed = (feedKey) => {
  const categoryMap = {
    'home': 'Trang chủ',
    'star': 'Star',
    'hoc-duong': 'Học đường',
    'beauty-fashion': 'Beauty & Fashion',
    'cine': 'Ciné',
    'musik': 'Musik',
    'the-gioi-do-day': 'Thế Giới Đó Đây',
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
