const DataBase = require('../../database/connection.js');

 const addBlog = (req, res) => {
  let { title, content, userId } = req.body;

  DataBase.query(`INSERT INTO blogs (title, content, userId) VALUES ('${title}', '${content}', ${userId})`, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    if (result.affectedRows > 0) {
      res.json({ message: 'Blog added' });
    } else {
      res.json({ message: 'Failed to add blog' });
    }
  });
};

const allBlogs = (req, res) => {
  DataBase.query(`SELECT * FROM blogs`, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    res.json({ message: 'All blogs', result });
  });
} ;

const userBlogs =  (req, res) => {
  let { userId } = req.params;

  DataBase.query(`SELECT * FROM blogs WHERE userId = ${userId}`, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    res.json({ message: ' Here is User blogs ', result });
  });
};

const blogById =  (req, res) => {
  let { id } = req.params;

  DataBase.query(`SELECT * FROM blogs WHERE id = ${id}`, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    res.json({ message: 'Blog by id', result });
  });
};

const updateBlog = (req, res) => {
  let { id } = req.params;
  let { title, content } = req.body;  

  DataBase.query(`UPDATE blogs SET title = '${title}', content = '${content}' WHERE id = ${id}`, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    if (result.affectedRows > 0) {
      res.json({ message: 'Blog updated' });
    } else {
      res.json({ message: 'Failed to update blog' });
    }
  });
};

const deleteBlog = (req, res) => {
  let { id } = req.params;  

  DataBase.query(`DELETE FROM blogs WHERE id = ${id}`, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    if (result.affectedRows > 0) {
      res.json({ message: 'Blog deleted' });
    } else {
      res.json({ message: 'Failed to delete blog' });
    }
  });
}
module.exports = { addBlog, allBlogs, userBlogs, blogById, updateBlog, deleteBlog };