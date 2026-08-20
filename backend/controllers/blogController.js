import BlogPost from '../models/BlogPost.js'

// PUBLIC — BlogPage.jsx
export async function getPublishedPosts(req, res, next) {
  try {
    const posts = await BlogPost.find({ published: true }).sort({ createdAt: -1 })
    res.json(posts)
  } catch (err) {
    next(err)
  }
}

export async function getPostBySlug(req, res, next) {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug, published: true })
    if (!post) return res.status(404).json({ message: 'Post not found' })
    res.json(post)
  } catch (err) {
    next(err)
  }
}

// ADMIN — AdminBlog.jsx
export async function getAllPosts(req, res, next) {
  try {
    const posts = await BlogPost.find().sort({ createdAt: -1 })
    res.json(posts)
  } catch (err) {
    next(err)
  }
}

export async function createPost(req, res, next) {
  try {
    const post = await BlogPost.create(req.body)
    res.status(201).json(post)
  } catch (err) {
    next(err)
  }
}

export async function updatePost(req, res, next) {
  try {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    })
    if (!post) return res.status(404).json({ message: 'Post not found' })
    res.json(post)
  } catch (err) {
    next(err)
  }
}

export async function deletePost(req, res, next) {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    res.json({ message: 'Post deleted' })
  } catch (err) {
    next(err)
  }
}
