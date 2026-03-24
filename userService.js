function getUser(id) {

    return { id, name: "Updated User(other developer also combined)" };

}
function addUser(name) {
    return { id: Date.now(), name };
}
module.exports = { getUser,addUser };