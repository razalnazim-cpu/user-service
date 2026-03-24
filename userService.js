function getUser(id) {
    return { id, name: "John Doe" };
}
function addUser(name) {
    return { id: Date.now(), name };
}
module.exports = { getUser,addUser };