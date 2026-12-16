function login(user, password) {
  return user === "admin" && password.length >= 8;
}
module.exports = { login };
