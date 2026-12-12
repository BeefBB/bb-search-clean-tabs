const tabOptions = {
  ai: { label: "AI 模式", aliases: ["AI Mode", "Copilot", "Copilot Search"] },
  web: {
    label: "網頁", movable: true,
    aliases: ["网页", "Web", "Web Mode", "網頁模式", "网页模式", "網路模式", "网络模式"]
  },
  images: { label: "圖片", aliases: ["图片", "Image", "Images"], mode: "show" },
  videos: { label: "影片", aliases: ["視頻", "视频", "Video", "Videos"] },
  shortVideos: { label: "短片", aliases: ["短影音", "短视频", "Short videos"] },
  maps: { label: "地圖", aliases: ["地图", "Map", "Maps"], movable: true },
  news: { label: "新聞", aliases: ["新闻", "News"] },
  shopping: { label: "購物", aliases: ["购物", "Shopping"], movable: true },
  forums: { label: "論壇", aliases: ["论坛", "Forums"], movable: true },
  flights: { label: "航班", aliases: ["Flight", "Flights"], movable: true },
  books: { label: "書籍", aliases: ["图书", "书籍", "Books"], movable: true },
  tools: { label: "工具", aliases: ["Tools"], movable: true, mode: "move" }
};

const defaultSettings = Object.freeze({
  enabled: true,
  ...Object.fromEntries(Object.entries(tabOptions).map(([key, tab]) => [key, tab.mode ?? "hide"]))
});
