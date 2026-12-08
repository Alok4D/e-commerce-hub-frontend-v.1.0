export interface BlogComment {
  id: number;
  author: string;
  date: string;
  avatar: string;
  content: string;
  replyTo?: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  date: string;
  sidebarDate: string;
  archive: string;
  author: string;
  commentsCount: number;
  categories: string[];
  tags: string[];
  image: string;
  thumb: string;
  inlineImage: string;
  excerpt: string;
  firstLetter: string;
  firstParagraphRest: string;
  secondParagraph: string;
  quoteText: string;
  quoteAuthor: string;
  thirdParagraph: string;
  fourthParagraph: string;
  initialComments: BlogComment[];
}

export const BLOG_CATEGORIES = [
  { name: "Backpack", count: 8 },
  { name: "Fashion", count: 4 },
  { name: "Life Style", count: 4 },
  { name: "Shorts", count: 5 },
  { name: "Swimwear", count: 4 },
];

export const BLOG_ARCHIVES = ["May 2018", "April 2017"];

export const BLOG_TAGS = [
  "2021",
  "Apple",
  "camera",
  "computer",
  "electric",
  "game",
  "Hot",
  "laptop",
  "Mimimal",
  "phone",
  "Simple",
  "Sport",
  "Trend",
];

const DEFAULT_COMMENT: BlogComment = {
  id: 1,
  author: "Wpbingo",
  date: "June 15, 2018",
  avatar: "/images/blog/avatar.jpg",
  content:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam fringilla augue nec est tristique auctor. Donec non est at libero vulputate rutrum. Morbi ornare lectus quis justo gravida semper. Nulla tellus mi, vulputate adipiscing cursus eu, suscipit id nulla.",
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 3976,
    slug: "traveling-solo-is-awesome",
    title: "Traveling Solo Is Awesome",
    date: "April 26, 2021",
    sidebarDate: "May 30, 2018",
    archive: "May 2018",
    author: "Wpbingo",
    commentsCount: 7,
    categories: ["Backpack", "Fashion", "Life Style"],
    tags: ["Hot", "Trend", "Simple", "Sport"],
    image: "/images/blog/post-1.jpg",
    thumb: "/images/blog/thumb-1.jpg",
    inlineImage: "/images/blog/content-inline.jpg",
    excerpt:
      "sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci....",
    firstLetter: "s",
    firstParagraphRest:
      "ed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi. Vivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.",
    secondParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.",
    quoteText:
      "Vivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit. Phasellus accumsan cursus velitid ante tempus hendrerit. Donec interdum, metus et hendrerit aliquet\u201D",
    quoteAuthor: "ROBERT SMITH",
    thirdParagraph:
      "Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.",
    fourthParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.",
    initialComments: [DEFAULT_COMMENT],
  },
  {
    id: 3974,
    slug: "a-beautiful-sunday-morning",
    title: "A Beautiful Sunday Morning",
    date: "April 26, 2021",
    sidebarDate: "May 30, 2018",
    archive: "May 2018",
    author: "Wpbingo",
    commentsCount: 1,
    categories: ["Backpack", "Fashion", "Shorts"],
    tags: ["2021", "Apple", "camera", "Mimimal"],
    image: "/images/blog/post-2.jpg",
    thumb: "/images/blog/thumb-2.jpg",
    inlineImage: "/images/blog/content-inline.jpg",
    excerpt:
      "sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci....",
    firstLetter: "s",
    firstParagraphRest:
      "ed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi. Vivamus aliquet elit ac nisl.",
    secondParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.",
    quoteText:
      "Vivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit. Phasellus accumsan cursus velitid ante tempus hendrerit. Donec interdum, metus et hendrerit aliquet\u201D",
    quoteAuthor: "ROBERT SMITH",
    thirdParagraph:
      "Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.",
    fourthParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus.",
    initialComments: [DEFAULT_COMMENT],
  },
  {
    id: 3971,
    slug: "kitchen-inspired-on-japanese",
    title: "Kitchen inspired on Japanese",
    date: "April 26, 2021",
    sidebarDate: "May 30, 2018",
    archive: "May 2018",
    author: "Wpbingo",
    commentsCount: 1,
    categories: ["Backpack", "Fashion", "Life Style"],
    tags: ["electric", "phone"],
    image: "/images/blog/post-3.jpg",
    thumb: "/images/blog/thumb-3.jpg",
    inlineImage: "/images/blog/content-inline.jpg",
    excerpt:
      "sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci....",
    firstLetter: "s",
    firstParagraphRest:
      "ed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisiVivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit.Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.",
    secondParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.",
    quoteText:
      "Vivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit. Phasellus accumsan cursus velitid ante tempus hendrerit. Donec interdum, metus et hendrerit aliquet\u201D",
    quoteAuthor: "ROBERT SMITH",
    thirdParagraph:
      "Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.",
    fourthParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.",
    initialComments: [DEFAULT_COMMENT],
  },
  {
    id: 3968,
    slug: "lorem-ipsum-dolor-sit-amet-enim",
    title: "Lorem ipsum dolor sit amet enim",
    date: "January 4, 2024",
    sidebarDate: "May 30, 2018",
    archive: "May 2018",
    author: "Wpbingo",
    commentsCount: 0,
    categories: ["Backpack", "Fashion", "Life Style", "Swimwear"],
    tags: ["computer", "laptop", "game"],
    image: "/images/blog/post-4.jpg",
    thumb: "/images/blog/post-4.jpg",
    inlineImage: "/images/blog/content-inline.jpg",
    excerpt:
      "sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci....",
    firstLetter: "s",
    firstParagraphRest:
      "ed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.",
    secondParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus.",
    quoteText:
      "Vivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit. Phasellus accumsan cursus velitid ante tempus hendrerit. Donec interdum, metus et hendrerit aliquet\u201D",
    quoteAuthor: "ROBERT SMITH",
    thirdParagraph:
      "Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor.",
    fourthParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit.",
    initialComments: [],
  },
  {
    id: 3965,
    slug: "post-format-gallery-blogs",
    title: "Post format gallery blogs",
    date: "January 4, 2024",
    sidebarDate: "April 17, 2017",
    archive: "April 2017",
    author: "Wpbingo",
    commentsCount: 1,
    categories: ["Backpack", "Shorts", "Swimwear"],
    tags: ["camera", "Hot", "Trend"],
    image: "/images/blog/post-5.jpg",
    thumb: "/images/blog/post-5.jpg",
    inlineImage: "/images/blog/content-inline.jpg",
    excerpt:
      "Nunc aliquet, justo non commodo congue, velit sem pulvinar enim, ac bibendum mi mi eget libero. Maecenas ac viverra enim, et laoreet lacus. Etiam nisi diam, sagittis ac quam at, posuere hendrerit eros. Praesent aliquam tincidunt tempor. Lorem ipsum dolor sit amet, consectetur adipiscing elit....",
    firstLetter: "N",
    firstParagraphRest:
      "unc aliquet, justo non commodo congue, velit sem pulvinar enim, ac bibendum mi mi eget libero. Maecenas ac viverra enim, et laoreet lacus. Etiam nisi diam, sagittis ac quam at, posuere hendrerit eros. Praesent aliquam tincidunt tempor.",
    secondParagraph:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas interdum odio lorem, non ultricies mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit.",
    quoteText:
      "Vivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit. Phasellus accumsan cursus velitid ante tempus hendrerit. Donec interdum, metus et hendrerit aliquet\u201D",
    quoteAuthor: "ROBERT SMITH",
    thirdParagraph:
      "Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor.",
    fourthParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit.",
    initialComments: [DEFAULT_COMMENT],
  },
  {
    id: 3962,
    slug: "post-format-audio-blogs",
    title: "Post format audio blogs",
    date: "April 26, 2021",
    sidebarDate: "April 17, 2017",
    archive: "April 2017",
    author: "Wpbingo",
    commentsCount: 1,
    categories: ["Backpack", "Shorts", "Swimwear"],
    tags: ["Apple", "Simple", "Sport"],
    image: "/images/blog/post-6.jpg",
    thumb: "/images/blog/post-6.jpg",
    inlineImage: "/images/blog/content-inline.jpg",
    excerpt:
      "Nunc aliquet, justo non commodo congue, velit sem pulvinar enim, ac bibendum mi mi eget libero. Maecenas ac viverra enim, et laoreet lacus. Etiam nisi diam, sagittis ac quam at, posuere hendrerit eros. Praesent aliquam tincidunt tempor. Lorem ipsum dolor sit amet, consectetur adipiscing elit....",
    firstLetter: "N",
    firstParagraphRest:
      "unc aliquet, justo non commodo congue, velit sem pulvinar enim, ac bibendum mi mi eget libero. Maecenas ac viverra enim, et laoreet lacus. Etiam nisi diam, sagittis ac quam at, posuere hendrerit eros.",
    secondParagraph:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas interdum odio lorem, non ultricies mi. Etiam rhoncus. Nunc interdum lacus sit amet orci.",
    quoteText:
      "Vivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit. Phasellus accumsan cursus velitid ante tempus hendrerit. Donec interdum, metus et hendrerit aliquet\u201D",
    quoteAuthor: "ROBERT SMITH",
    thirdParagraph:
      "Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.",
    fourthParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.",
    initialComments: [DEFAULT_COMMENT],
  },
  {
    id: 3959,
    slug: "post-format-video-blogs",
    title: "Post format video blogs",
    date: "April 26, 2021",
    sidebarDate: "April 17, 2017",
    archive: "April 2017",
    author: "Wpbingo",
    commentsCount: 2,
    categories: ["Backpack", "Life Style", "Shorts"],
    tags: ["game", "laptop", "2021"],
    image: "/images/blog/post-7.jpg",
    thumb: "/images/blog/post-7.jpg",
    inlineImage: "/images/blog/content-inline.jpg",
    excerpt:
      "Nunc aliquet, justo non commodo congue, velit sem pulvinar enim, ac bibendum mi mi eget libero. Maecenas ac viverra enim, et laoreet lacus. Etiam nisi diam, sagittis ac quam at, posuere hendrerit eros. Praesent aliquam tincidunt tempor....",
    firstLetter: "N",
    firstParagraphRest:
      "unc aliquet, justo non commodo congue, velit sem pulvinar enim, ac bibendum mi mi eget libero. Maecenas ac viverra enim, et laoreet lacus. Etiam nisi diam, sagittis ac quam at, posuere hendrerit eros.",
    secondParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit.",
    quoteText:
      "Vivamus aliquet elit ac nisl. Ut a nisl id ante tempus hendrerit. Phasellus accumsan cursus velitid ante tempus hendrerit. Donec interdum, metus et hendrerit aliquet\u201D",
    quoteAuthor: "ROBERT SMITH",
    thirdParagraph:
      "Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.",
    fourthParagraph:
      "Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Etiam rhoncus. Nunc interdum lacus sit amet orci.",
    initialComments: [DEFAULT_COMMENT],
  },
];

export const RECENT_SIDEBAR_POSTS = BLOG_POSTS.slice(0, 3);

export function getBlogPostBySlug(slug: string): {
  post: BlogPost;
  prevPost: BlogPost;
  nextPost: BlogPost;
} {
  const index = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const safeIndex = index >= 0 ? index : 2; // fallback to Kitchen inspired on Japanese
  const post = BLOG_POSTS[safeIndex];
  const prevPost =
    BLOG_POSTS[(safeIndex + 1) % BLOG_POSTS.length];
  const nextPost =
    BLOG_POSTS[(safeIndex - 1 + BLOG_POSTS.length) % BLOG_POSTS.length];
  return { post, prevPost, nextPost };
}
