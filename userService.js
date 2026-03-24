function getUser(id) {
    return { id, name: "Updated User" };
}
function addUser(name) {
    return { id: Date.now(), name };
}
module.exports = { getUser,addUser };