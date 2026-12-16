function signup(user) {
  return { user, createdAt: new Date() };
}
module.exports = { signup };
