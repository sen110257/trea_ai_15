export const categories = [
  { id: 1, name: '美食探店', icon: 'Food', color: '#FF6B9D' },
  { id: 2, name: '奶茶饮品', icon: 'CoffeeCup', color: '#FFA726' },
  { id: 3, name: '咖啡休闲', icon: 'CoffeeCup', color: '#8D6E63' },
  { id: 4, name: '网红打卡', icon: 'Camera', color: '#EC407A' },
  { id: 5, name: '逛街购物', icon: 'ShoppingBag', color: '#AB47BC' },
  { id: 6, name: '旅行游玩', icon: 'Location', color: '#42A5F5' },
  { id: 7, name: '健身运动', icon: 'Dish', color: '#66BB6A' },
  { id: 8, name: '美妆护肤', icon: 'StarFilled', color: '#FFCA28' },
  { id: 9, name: '家居生活', icon: 'House', color: '#26A69A' },
  { id: 10, name: '更多', icon: 'MoreFilled', color: '#78909C' }
]

export const users = [
  {
    id: 1,
    username: '甜甜圈少女',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20asian%20girl%20avatar%20portrait%20cartoon%20style&image_size=square',
    bio: '热爱探店的小吃货一枚 🍩',
    followers: 12580,
    following: 328,
    posts: 86
  },
  {
    id: 2,
    username: '城市探险家',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=handsome%20asian%20man%20avatar%20portrait%20modern%20style&image_size=square',
    bio: '发现城市里的每一处美好 🏙️',
    followers: 28900,
    following: 156,
    posts: 156
  },
  {
    id: 3,
    username: '奶茶控小美',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pretty%20girl%20drinking%20bubble%20tea%20cartoon%20avatar&image_size=square',
    bio: '一天一杯奶茶，快乐加倍 🧋',
    followers: 8650,
    following: 234,
    posts: 45
  },
  {
    id: 4,
    username: '摄影师阿杰',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=photographer%20asian%20man%20with%20camera%20avatar%20style&image_size=square',
    bio: '用镜头记录生活的美好瞬间 📷',
    followers: 56800,
    following: 89,
    posts: 234
  },
  {
    id: 5,
    username: '美食博主Luna',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20asian%20woman%20food%20blogger%20avatar&image_size=square',
    bio: '吃遍天下美食，分享最真实的体验 🍜',
    followers: 125000,
    following: 567,
    posts: 568
  }
]

export const notes = [
  {
    id: 1,
    title: '藏在老巷子里的宝藏咖啡馆！氛围感绝了 ☕️',
    content: '今天发现了一家超有氛围感的宝藏咖啡馆，藏在老巷子里，推门进去就被惊艳到了！整体是复古工业风设计，搭配温暖的灯光，拍照超级出片！点了他们家的招牌拿铁，拉花很漂亮，咖啡香气浓郁，口感丝滑。搭配一块提拉米苏蛋糕，甜而不腻，超级治愈~ 这里很适合闺蜜下午茶或者一个人安静地看书发呆，推荐给大家！',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20vintage%20coffee%20shop%20interior%20warm%20lighting%20wooden%20furniture&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=latte%20art%20coffee%20cup%20on%20wooden%20table%20tiramisu%20cake&image_size=square_hd'
    ],
    user: users[0],
    category: categories[2],
    likes: 2345,
    comments: 186,
    collections: 876,
    shares: 123,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-01-15 14:30',
    tags: ['咖啡店', '复古风', '下午茶', '拍照打卡']
  },
  {
    id: 2,
    title: '这杯芋泥波波奶茶绝了！一口下去幸福感爆棚 🧋',
    content: '终于喝到了这家传说中的芋泥波波奶茶！真的太绝了！芋泥超级绵密，是那种手工现捣的口感，带着自然的芋头香气。波波QQ弹弹的，甜度刚刚好。奶茶底用的是纯鲜奶，茶香和奶香完美融合。而且杯子颜值也很高，拿在手上拍照超好看！店里还有其他很多口味，下次一定要来试试杨枝甘露~',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bubble%20tea%20taro%20flavor%20in%20transparent%20cup%20with%20purple%20color&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20taro%20milk%20tea%20with%20tapioca%20pearls%20close%20up&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20milk%20tea%20shop%20interior%20pink%20decoration&image_size=square_hd'
    ],
    user: users[2],
    category: categories[1],
    likes: 5678,
    comments: 432,
    collections: 2156,
    shares: 345,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-01-14 16:45',
    tags: ['奶茶', '芋泥控', '饮品', '网红店']
  },
  {
    id: 3,
    title: '城市高空观景餐厅！夜景太美了 🌃',
    content: '约会必来的宝藏餐厅！位于52层高空，整个城市的夜景尽收眼底。窗边的位置需要提前预约，视野真的超级棒！菜品也很精致，推荐他们家的惠灵顿牛排，外酥里嫩，搭配红酒酱汁简直绝了。环境很有情调，适合约会或者庆祝纪念日。服务也很贴心，服务员会主动帮忙拍照，真的太懂女生了！',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=romantic%20high%20rise%20restaurant%20city%20night%20view%20window%20seat&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20wellington%20steak%20on%20white%20plate%20fine%20dining&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20city%20skyline%20at%20night%20from%20skyscraper%20restaurant&image_size=square_hd'
    ],
    user: users[1],
    category: categories[3],
    likes: 8923,
    comments: 567,
    collections: 4321,
    shares: 678,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-01-13 20:15',
    tags: ['高空餐厅', '夜景', '约会圣地', '浪漫', '西餐']
  },
  {
    id: 4,
    title: '超治愈的ins风甜品店！每一口都是幸福 🍰',
    content: '被这家甜品店的颜值吸引过来的，果然没有让我失望！整个店铺是清新的ins风装修，白色为主调，搭配绿植和温柔的灯光，拍照真的太出片了！点了招牌草莓千层和芒果班戟，千层的层次超级分明，奶油口感轻盈不腻，草莓新鲜又甜。芒果班戟的芒果果肉超级大块，搭配软糯的班戟皮，真的太好吃了！',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ins%20style%20dessert%20shop%20interior%20white%20decoration%20green%20plants&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=strawberry%20mille%20crepe%20cake%20with%20fresh%20strawberries%20on%20top&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mango%20pancake%20with%20big%20mango%20pieces%20dessert&image_size=square_hd'
    ],
    user: users[4],
    category: categories[0],
    likes: 4567,
    comments: 321,
    collections: 1876,
    shares: 234,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-01-12 15:20',
    tags: ['甜品', 'ins风', '下午茶', '蛋糕', '治愈系']
  },
  {
    id: 5,
    title: '小众设计师品牌集合店！太好逛了 👜',
    content: '发现了一家超级宝藏的设计师品牌集合店！里面有好多国内独立设计师的作品，衣服、包包、配饰应有尽有，风格都很独特，不容易撞款。店铺装修也很有设计感，简约高级，逛起来很舒服。店员小姐姐也很nice，会耐心地给你介绍每个品牌的设计理念，还会根据你的风格给你推荐。价格也很合理，性价比很高，喜欢小众设计的姐妹们一定要来逛逛！',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20designer%20clothing%20store%20interior%20minimalist%20style&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashionable%20clothes%20bags%20accessories%20display%20in%20boutique&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20fashion%20items%20minimalist%20designer%20brands&image_size=square_hd'
    ],
    user: users[3],
    category: categories[4],
    likes: 3456,
    comments: 234,
    collections: 1234,
    shares: 156,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-01-11 11:30',
    tags: ['设计师品牌', '小众', '购物', '时尚', '穿搭']
  },
  {
    id: 6,
    title: '城市周边绝美露营地！周末放空好去处 ⛺️',
    content: '周末和朋友们一起去了这个超美的露营地，从市区开车一个多小时就到了，很方便！营地在一片草地上，背靠青山，面朝湖水，风景真的绝了。营地设施很齐全，可以租帐篷、天幕、桌椅，也可以自带装备。我们下午在这里野餐、拍照、聊天，傍晚看日落，晚上看星星，真的太治愈了！远离城市的喧嚣，享受大自然的美好，这才是周末该有的样子！',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20camping%20site%20by%20lake%20with%20green%20grass%20mountains&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=glamping%20tent%20with%20canopy%20picnic%20setup%20sunset%20view&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=starlit%20sky%20over%20camping%20site%20peaceful%20nature&image_size=square_hd'
    ],
    user: users[1],
    category: categories[5],
    likes: 6789,
    comments: 456,
    collections: 3456,
    shares: 456,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-01-10 18:00',
    tags: ['露营', '周边游', '周末去哪', '大自然', '治愈']
  },
  {
    id: 7,
    title: '超好用的护肤品推荐！皮肤真的变好了 ✨',
    content: '用了一个月的护肤品，皮肤状态真的肉眼可见地变好了！必须来给姐妹们安利一下！我用的是这套补水保湿系列，精华液的质地很清爽，吸收超级快，一点也不黏腻。面霜是那种冰淇淋质地，上脸很舒服，保湿效果也很好，我这个大干皮用了之后皮肤一整天都水润润的。而且价格也很亲民，性价比超高！学生党也完全负担得起。',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20skincare%20products%20set%20serum%20cream%20minimalist%20packaging&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hand%20applying%20serum%20texture%20clear%20absorbing&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20glowing%20skin%20after%20skincare%20routine&image_size=square_hd'
    ],
    user: users[4],
    category: categories[7],
    likes: 9876,
    comments: 789,
    collections: 5678,
    shares: 890,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-01-09 21:15',
    tags: ['护肤', '好物推荐', '补水', '学生党', '平价好物']
  },
  {
    id: 8,
    title: '超有氛围感的书店！是梦想中的样子 📚',
    content: '一直梦想着能有一家这样的书店，今天终于找到了！这家书店藏在老建筑里，保留了原有的建筑风格，又加入了现代设计元素，复古又时尚。书架是从地板到天花板的设计，里面有各种各样的书，从文学到艺术，从历史到科技，应有尽有。店里有很多舒适的阅读区，可以点一杯咖啡，找一本喜欢的书，静静地坐上一下午。这里真的是爱书人的天堂！',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20bookstore%20interior%20floor%20to%20ceiling%20bookshelves%20vintage%20style&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=reading%20corner%20in%20bookstore%20with%20armchair%20coffee%20table&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=books%20on%20shelf%20warm%20lighting%20peaceful%20atmosphere&image_size=square_hd'
    ],
    user: users[3],
    category: categories[8],
    likes: 4321,
    comments: 234,
    collections: 2134,
    shares: 213,
    isLiked: false,
    isCollected: false,
    createdAt: '2024-01-08 16:40',
    tags: ['书店', '阅读', '治愈', '文艺', '拍照打卡']
  }
]

export const messages = [
  {
    id: 1,
    type: 'like',
    user: users[1],
    content: '赞了你的笔记「藏在老巷子里的宝藏咖啡馆！」',
    time: '刚刚',
    isRead: false,
    noteId: 1
  },
  {
    id: 2,
    type: 'comment',
    user: users[2],
    content: '评论了你的笔记：这家店在哪里呀？好想去打卡！',
    time: '5分钟前',
    isRead: false,
    noteId: 2
  },
  {
    id: 3,
    type: 'follow',
    user: users[3],
    content: '关注了你',
    time: '10分钟前',
    isRead: true
  },
  {
    id: 4,
    type: 'like',
    user: users[4],
    content: '赞了你的笔记「超治愈的ins风甜品店！」',
    time: '1小时前',
    isRead: true,
    noteId: 4
  },
  {
    id: 5,
    type: 'comment',
    user: users[0],
    content: '评论了你的笔记：拍得好好看！请问是用什么相机拍的呀？',
    time: '2小时前',
    isRead: true,
    noteId: 3
  }
]

export const chatList = [
  {
    id: 1,
    user: users[1],
    lastMessage: '好的，那我们周末见！',
    time: '刚刚',
    unread: 2
  },
  {
    id: 2,
    user: users[2],
    lastMessage: '好呀好呀，我也想去那家咖啡店打卡',
    time: '30分钟前',
    unread: 0
  },
  {
    id: 3,
    user: users[3],
    lastMessage: '谢谢你的推荐，我已经下单了~',
    time: '2小时前',
    unread: 0
  },
  {
    id: 4,
    user: users[4],
    lastMessage: '期待你的下一篇探店笔记！',
    time: '昨天',
    unread: 0
  }
]

export const chatMessages = {
  1: [
    { id: 1, isMe: false, content: '嗨！看了你的探店笔记，拍得好好看呀~', time: '10:30' },
    { id: 2, isMe: true, content: '谢谢！你也喜欢探店吗？', time: '10:32' },
    { id: 3, isMe: false, content: '超级喜欢！我也是个探店爱好者，周末经常到处找好吃的好玩的', time: '10:35' },
    { id: 4, isMe: true, content: '太好了！那我们可以一起交流经验~', time: '10:37' },
    { id: 5, isMe: false, content: '好呀！你最近有发现什么好玩的地方吗？', time: '10:40' },
    { id: 6, isMe: true, content: '我上周发现了一家超棒的露营地，风景绝美！', time: '10:42' },
    { id: 7, isMe: false, content: '真的吗？在哪里呀？周末我也想去！', time: '10:45' },
    { id: 8, isMe: true, content: '在城郊的湖边，开车一个多小时就到了，很方便', time: '10:47' },
    { id: 9, isMe: false, content: '好的，那我们周末见！', time: '10:50' }
  ]
}

export const comments = [
  {
    id: 1,
    user: users[1],
    content: '这家店在哪里呀？好想去打卡！环境看起来超棒的~',
    time: '10分钟前',
    likes: 23,
    replies: [
      {
        id: 11,
        user: users[0],
        content: '在老巷子里，可以搜店名「时光咖啡」就能找到~',
        time: '8分钟前'
      }
    ]
  },
  {
    id: 2,
    user: users[2],
    content: '拍得好好看！请问是用什么相机拍的呀？我也想学拍照',
    time: '30分钟前',
    likes: 45,
    replies: []
  },
  {
    id: 3,
    user: users[3],
    content: '拿铁看起来好棒！下次我也要去试试，我也是个咖啡爱好者',
    time: '1小时前',
    likes: 18,
    replies: []
  },
  {
    id: 4,
    user: users[4],
    content: '收藏了！周末就和闺蜜一起去打卡，谢谢分享~',
    time: '2小时前',
    likes: 56,
    replies: []
  }
]

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('currentUser')
  if (userStr) {
    return JSON.parse(userStr)
  }
  return users[0]
}

export const saveCurrentUser = (user) => {
  localStorage.setItem('currentUser', JSON.stringify(user))
}

export const isLoggedIn = () => {
  return localStorage.getItem('isLoggedIn') === 'true'
}

export const login = (username, password) => {
  const user = { ...users[0] }
  user.username = username
  localStorage.setItem('isLoggedIn', 'true')
  saveCurrentUser(user)
  return user
}

export const logout = () => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('currentUser')
}

export const register = (username, password, email) => {
  const user = {
    id: Date.now(),
    username,
    email,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20avatar%20fresh%20style&image_size=square',
    bio: '这个人很懒，什么都没写...',
    followers: 0,
    following: 0,
    posts: 0
  }
  localStorage.setItem('isLoggedIn', 'true')
  saveCurrentUser(user)
  return user
}

const defaultNotes = [...notes]

const getCustomNotes = () => {
  const saved = localStorage.getItem('customNotes')
  return saved ? JSON.parse(saved) : []
}

const saveCustomNotes = (customNotesList) => {
  localStorage.setItem('customNotes', JSON.stringify(customNotesList))
}

export const getAllNotes = () => {
  const customNotes = getCustomNotes()
  return [...customNotes, ...defaultNotes]
}

export const getNoteById = (id) => {
  const customNotes = getCustomNotes()
  const customNote = customNotes.find(n => n.id === parseInt(id) || n.id === id)
  if (customNote) return customNote
  return defaultNotes.find(n => n.id === parseInt(id))
}

export const addNote = (noteData) => {
  const customNotes = getCustomNotes()
  const currentUser = getCurrentUser()
  const newNote = {
    id: Date.now(),
    title: noteData.title,
    content: noteData.content,
    images: noteData.images || [],
    user: currentUser,
    category: noteData.category || categories[0],
    likes: 0,
    comments: 0,
    collections: 0,
    shares: 0,
    isLiked: false,
    isCollected: false,
    createdAt: new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).replace(/\//g, '-'),
    tags: noteData.tags || [],
    location: noteData.location || ''
  }
  customNotes.unshift(newNote)
  saveCustomNotes(customNotes)
  return newNote
}

export const updateNote = (id, updates) => {
  const customNotes = getCustomNotes()
  const index = customNotes.findIndex(n => n.id === parseInt(id) || n.id === id)
  if (index > -1) {
    customNotes[index] = { ...customNotes[index], ...updates }
    saveCustomNotes(customNotes)
    return customNotes[index]
  }
  return null
}

export const toggleLike = (noteId) => {
  const customNotes = getCustomNotes()
  const index = customNotes.findIndex(n => n.id === parseInt(noteId) || n.id === noteId)
  if (index > -1) {
    customNotes[index].isLiked = !customNotes[index].isLiked
    customNotes[index].likes += customNotes[index].isLiked ? 1 : -1
    saveCustomNotes(customNotes)
    return customNotes[index]
  }
  return null
}

export const toggleCollect = (noteId) => {
  const customNotes = getCustomNotes()
  const index = customNotes.findIndex(n => n.id === parseInt(noteId) || n.id === noteId)
  if (index > -1) {
    customNotes[index].isCollected = !customNotes[index].isCollected
    customNotes[index].collections += customNotes[index].isCollected ? 1 : -1
    saveCustomNotes(customNotes)
    return customNotes[index]
  }
  return null
}

export const getMyPosts = () => {
  const currentUser = getCurrentUser()
  const customNotes = getCustomNotes()
  return customNotes.filter(n => n.user.id === currentUser.id)
}

export const getMyCollections = () => {
  const customNotes = getCustomNotes()
  return customNotes.filter(n => n.isCollected)
}
