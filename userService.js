function getUser(id) {

    return { id, name: "Updated User(other developer also combined)" };

}
function createUser(name) {
    return { id: Date.now(), name };
}
module.exports = { getUser, createUser };