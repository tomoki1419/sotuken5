// 食べ物メニューのデータ
const featuredFoodItems = [
    {
        image: '../html/images/パスタ.jpg',
        name: '季節の彩りパスタ',
        price: '¥1,500',
        description: '旬の野菜をたっぷり使った、彩り豊かなパスタ。'
    },
    {
        image: '../html/images/ハンバーグ.jpg',
        name: 'ジューシー国産ハンバーグ',
        price: '¥1,200',
        description: '厳選された国産豚肉を使った、ジューシーなハンバーグです。'
    },
    {
        image: '../html/images/ラーメン.jpg',
        name: '特製だし醤油ラーメン',
        price: '¥1,200',
        description: '自家製だしのおいしいラーメン。'
    },
    {
        image: '../html/images/天丼.jpg',
        name: 'タレたっぷり天丼',
        price: '¥1,000',
        description: '特製のタレをたっぷりかけた、揚げたての天丼です。'
    },
    {
        image: '../html/images/パスタ.jpg',
        name: '季節の彩りパスタ',
        price: '¥1,500',
        description: '旬の野菜をたっぷり使った、彩り豊かなパスタ。'
    },
];

// 飲み物メニューのデータ
const featuredDrinkItems = [
    {
        image: '../html/images/オレンジジュース.jpg',
        name: 'オレンジジュース',
        price: '¥200',
        description: '100%果汁の爽やかなオレンジジュースです。'
    },
    {
        image: '../html/images/ジンジャエール.jpg',
        name: 'ジンジャエール',
        price: '¥200',
        description: 'ピリッとした生姜の風味が効いた、特製ジンジャエール。'
    },
    {
        image: '../html/images/オレンジジュース.jpg',
        name: 'オレンジジュース',
        price: '¥200',
        description: '100%果汁の爽やかなオレンジジュースです。'
    },
];

const featuredDesertItems = [
   {
        image: '../html/images/かき氷.jpg',
        name: 'いちごのかき氷',
        price: '¥800',
        description: 'ひんやりとした口どけの良い、特製いちごかき氷。'
    },
];

// HTMLのコンテナを取得
const foodContainer = document.getElementById('featured-food-container');
const drinkContainer = document.getElementById('featured-drink-container');
const desertContainer = document.getElementById('featured-desert-container');


// メニューをHTMLに挿入する関数
function renderMenuItems(items, container) {
  container.innerHTML = ''; // 既存のコンテンツをクリア
  items.forEach(item => {
    const menuItemDiv = document.createElement('div');
    menuItemDiv.classList.add('menu-item');
    menuItemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-info">
        <h4>${item.name}</h4>
        <p class="description">${item.description}</p>
        <p class="price">${item.price}</p>
      </div>
    `;
    container.appendChild(menuItemDiv);
  });
}

// 食べ物と飲み物のメニューを表示
renderMenuItems(featuredFoodItems, foodContainer);
renderMenuItems(featuredDrinkItems, drinkContainer);
renderMenuItems(featuredDesertItems, desertContainer);