// ## სწავლის შედეგი 6: Fetch API და async/await

// 1. fetch() მეთოდის დახმარებით მიიღეთ მონაცემები შემდეგ URL-დან:

// ```
// https:jsonplaceholder.typicode.com/posts?_limit=5
// ```

// ---

// 2. async/await-ის გამოყენებით გააგზავნეთ ეთი ობიექტი შემდეგ URL-ზე:

// ```
// https://jsonplaceholder.typicode.com/posts
// ```

// ```javascript
// {
//   "title": "My Test Post",
//   "body": "This is a test",
//   "userId": 1
// }
// ```

// შეამოწმეთ პასუხი OK არის თუ არა და აჩვენეთ სტატუსი კონსოლში.

// ---

// 3. axios-ის გამოყენებით მიიღეთ მონაცემები, გამოიყენეთ try/catch ბლოკი შეცდომების დასაჭერად.

// ```
// https://jsonplaceholder.typicode.com/posts?_limit=5
// ```

// მიღებული მონაცემები გამოიტანეთ html გვერდზე, თითოეული პოსტი გამოყავით ცალკე ბლოკად, სადაც იქნება პოსტის სათაური და ტექსტი.

// ---

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

fetch(API_URL, {
  method: "GET" })
  .then((Response) => {
    return Response.json();
  })
  .then((data) => {
    console.log(data);
  });

const addPost = {
  title: "My Test Post",
  body: "This is a test",
  userId: 1,
};

async function createNewPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(post),
  });

  if (response.ok) {
    console.log("status is ok");
  } else {
    console.log("status is bad");
  }

  const result = await response.json();
  console.log(result);
}

createNewPost(addPost);

async function getPosts() {
  const response = await fetch(API_URL, { method: "GET" });

  const data = await response.json();

  return data;
}

async function renderPosts() {
  const posts = await getPosts();

  const mapString = posts
    .map((post) => {
      return `  
    
        <div>
          <h2>${post.id}</h2>
          <h3>${post.title}</h3>
          <p>${post.body}</p>
          
        </div>
    
    `;
    })
    .join("");

  document.querySelector(".box").innerHTML = mapString;
}

renderPosts();