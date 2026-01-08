const posts = [
  { title: "První článek", link: "posts/post1.html" },
  { title: "Druhý článek", link: "posts/post2.html" }
];

const postsContainer = document.getElementById('posts');

posts.forEach(post => {
  const div = document.createElement('div');
  div.className = 'post';
  div.innerHTML = `<h2><a href="${post.link}">${post.title}</a></h2>`;
  postsContainer.appendChild(div);
});
