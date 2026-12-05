export interface Product {
  name: string;
  explanation: string;
  detail: string;
  url: string;
  url2?: string;
  img?: string;
}

export const productsData: Product[] = [
  {
    name: '席替えアプリ',
    explanation: '最大10×15マスの席替えアプリ',
    detail:
      'React*MUIを使用して作成\nクラスで行われる席替えを分かりやすいUIでシステム化しようと思い作成。\n縦1~15×横1~10の最大150人まで対応。',
    url: 'https://github.com/iso1216/seat-allocation-app',
    url2: 'https://iso1216.github.io/seat-allocation-app/',
    img: 'https://github.com/iso1216/portfolio/blob/main/public/img/seat.png?raw=true',
  },
  {
    name: 'マインスイーパー',
    explanation: '複数難易度でキー入力でもプレイ可能なマインスイーパー',
    detail:
      'React*MUIを使用して作成\nReactのtutorialのシステムを改編し暇つぶしにちょうどいいゲームを作ってみようと思い作成し、知り合いからどういった機能が欲しいかなどを聞き込みし、それに合わせた機能を実装している。',
    url: 'https://github.com/iso1216/mine-sweeper',
    url2: 'https://iso1216.github.io/mine-sweeper/',
    img: 'https://github.com/iso1216/portfolio/blob/main/public/img/mine-sweeper.png?raw=true',
  },
  {
    name: 'Relicインターン',
    explanation: '名古屋市内の交通事故情報についてを投稿することができる掲示板アプリ',
    detail: 'Laravelを使用して作成\nチームで話し合い企画立案から設計、開発までを行った。',
    url: 'https://github.com/iso1216/internship-relic',
  },
  {
    name: '会計管理アプリ',
    explanation: '学園祭用に作成した売上や支出を記録することができる会計管理アプリ',
    detail:
      'Laravelを使用して作成\n学園際の会計管理を今まで紙で行っていたので、システム化することで会計が楽になりミスを減らすことにつながると思い作成。',
    url: 'https://github.com/iso1216/cash-coordinater',
    img: 'https://github.com/iso1216/portfolio/blob/main/public/img/cash.png?raw=true',
  },
  {
    name: 'オセロ',
    explanation: '対人やCPU対戦のできるオセロのアプリ',
    detail: 'React*MUIを使用して作成\nReact+MUIについての復習を目的として作成。',
    url: 'https://github.com/iso1216/reversi-master',
    img: 'https://github.com/iso1216/portfolio/blob/main/public/img/reversi.png?raw=true',
  },
];
