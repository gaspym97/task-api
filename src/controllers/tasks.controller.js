const getTasks = (req, res) => {
    const tasks = [
        { id: 1, title: 'Task 1', completed: false },
    ]
    res.json(tasks)
}

module.exports = {
    getTasks
}