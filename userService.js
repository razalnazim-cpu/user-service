function getUser(id) {
    return { id, name: "other developer changed or updated user name" };
}
function addUser(name) {
    return { id: Date.now(), name };
}
module.exports = { getUser,addUser };