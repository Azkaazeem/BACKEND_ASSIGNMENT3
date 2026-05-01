const topics = [
  {
    id: 1,
    title: 'JWT',
    overview: 'JWT stands for JSON Web Token. It is a compact and secure way to send information between a client and a server as a JSON object. In backend applications, JWT is commonly used for authentication and authorization. After a user logs in successfully, the server creates a token that contains user information, signs it with a secret key, and sends it back to the client. The client then sends this token with future requests, usually in the Authorization header. The server verifies the token before allowing access to protected routes.',
    example: `const jwt = require('jsonwebtoken');

const token = jwt.sign(
  { userId: 1, email: 'user@example.com' },
  'mySecretKey',
  { expiresIn: '1h' }
);

console.log(token);`
  },
  {
    id: 2,
    title: 'Mongoose',
    overview: 'Mongoose is an Object Data Modeling library for MongoDB and Node.js. It helps developers define schemas, create models, validate data, and interact with MongoDB using clean JavaScript methods. Instead of writing raw MongoDB queries everywhere, Mongoose lets you work with structured models such as User, Product, or BlogPost. It is especially useful in Express applications because it keeps database logic organized and easier to maintain.',
    example: `const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model('User', userSchema);`
  },
  {
    id: 3,
    title: 'bcrypt',
    overview: 'bcrypt is a password-hashing library used to store passwords safely. A backend should never store plain text passwords. bcrypt converts a password into a hashed value using a salt, which makes it much harder for attackers to recover the original password. During login, bcrypt compares the entered password with the saved hash. If they match, the user can be authenticated.',
    example: `const bcrypt = require('bcrypt');

const password = 'myPassword123';
const hashedPassword = await bcrypt.hash(password, 10);

const isMatch = await bcrypt.compare(password, hashedPassword);
console.log(isMatch);`
  },
  {
    id: 4,
    title: 'MVC',
    overview: 'MVC stands for Model View Controller. It is an architectural pattern used to organize application code. In an Express backend API, the model handles data, the controller contains request and response logic, and the routes define endpoint paths. MVC makes the project cleaner because each file has a clear responsibility. This structure is easier to test, debug, and expand as the application grows.',
    example: `// route
router.get('/topics', getAllTopics);

// controller
const getAllTopics = (req, res) => {
  res.json(topics);
};`
  },
  {
    id: 5,
    title: 'Schema',
    overview: 'A schema defines the structure of data in an application. In Mongoose, a schema describes which fields a document should have, what data type each field should use, and what validation rules should apply. For example, a user schema can require a name, email, and password. Schemas help keep data consistent and reduce mistakes before saving data to a database.',
    example: `const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  }
});`
  },
  {
    id: 6,
    title: 'Middlewares',
    overview: 'Middleware functions run between the request and the final response in an Express application. They can read the request, modify it, stop it, or pass it to the next function. Middleware is commonly used for logging, authentication, error handling, parsing JSON data, and validating input. A middleware function receives req, res, and next. Calling next() allows the request to continue.',
    example: `const logger = (req, res, next) => {
  console.log(req.method, req.url);
  next();
};

app.use(logger);`
  },
  {
    id: 7,
    title: 'SSR',
    overview: 'SSR stands for Server-Side Rendering. In SSR, the server generates the HTML for a page and sends the ready-made page to the browser. This can improve first page load speed and search engine optimization because the browser receives meaningful HTML immediately. Frameworks like Next.js support SSR by rendering React components on the server before sending them to the client.',
    example: `export async function getServerSideProps() {
  const data = await fetch('https://api.example.com/posts');

  return {
    props: {
      posts: await data.json()
    }
  };
}`
  },
  {
    id: 8,
    title: 'CSR',
    overview: 'CSR stands for Client-Side Rendering. In CSR, the browser downloads JavaScript first, then JavaScript builds the page in the browser. This is common in React single-page applications. CSR can make navigation feel fast after the first load, but the initial page may take longer to display if the JavaScript bundle is large. Data is usually fetched from APIs after the page loads.',
    example: `useEffect(() => {
  fetch('/api/topics')
    .then((res) => res.json())
    .then((data) => setTopics(data));
}, []);`
  }
];

module.exports = topics;
