const ClickEvent = require("../models/ClickEvent");

const createClickEvent = async (data) => {
    return await ClickEvent.create(data);
};

module.exports = {
    createClickEvent,
};
