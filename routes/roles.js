var express = require('express');
var router = express.Router();
let { dataRole, dataUser } = require('../utils/data2');

// GET all roles
router.get('/', function (req, res, next) {
  let result = dataRole.filter(function (e) {
    return !e.isDeleted;
  });
  res.send(result);
});

// GET role by id
router.get('/:id', function (req, res, next) {
  let id = req.params.id;
  let result = dataRole.filter(function (e) {
    return e.id == id && !e.isDeleted;
  });
  if (result.length) {
    res.send(result[0]);
  } else {
    res.status(404).send({ message: "ID NOT FOUND" });
  }
});

// GET all users in a role
router.get('/:id/users', function (req, res, next) {
  let id = req.params.id;
  let role = dataRole.find(function (e) {
    return e.id == id && !e.isDeleted;
  });
  if (!role) {
    res.status(404).send({ message: "ID NOT FOUND" });
    return;
  }
  let users = dataUser.filter(function (e) {
    return e.role.id == id && !e.isDeleted;
  });
  res.send(users);
});

// CREATE role
router.post('/', function (req, res) {
  let nums = dataRole.map(function (e) {
    return parseInt(e.id.replace('r', ''));
  });
  let newId = 'r' + (Math.max(...nums) + 1);
  let newRole = {
    id: newId,
    name: req.body.name,
    description: req.body.description || '',
    creationAt: new Date(Date.now()),
    updatedAt: new Date(Date.now()),
  };
  dataRole.push(newRole);
  res.send(newRole);
});

// UPDATE role by id
router.put('/:id', function (req, res) {
  let id = req.params.id;
  let result = dataRole.filter(function (e) {
    return e.id == id && !e.isDeleted;
  });
  if (result.length) {
    result = result[0];
    let keys = Object.keys(req.body);
    for (const key of keys) {
      if (result[key] !== undefined) {
        result[key] = req.body[key];
      }
    }
    result.updatedAt = new Date(Date.now());
    res.send(result);
  } else {
    res.status(404).send({ message: "ID NOT FOUND" });
  }
});

// DELETE role by id (soft delete)
router.delete('/:id', function (req, res) {
  let id = req.params.id;
  let result = dataRole.filter(function (e) {
    return e.id == id && !e.isDeleted;
  });
  if (result.length) {
    result = result[0];
    result.isDeleted = true;
    result.updatedAt = new Date(Date.now());
    res.send(result);
  } else {
    res.status(404).send({ message: "ID NOT FOUND" });
  }
});

module.exports = router;
