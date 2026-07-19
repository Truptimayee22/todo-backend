const todoRoutes = require('./todoRoutes');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');

const router = (app) => {

    app.get('/', (req, res) => {
        res.send('Todo Backend Running');
    });

    app.use('/api/auth', authRoutes);
    app.use('/api/users', userRoutes);
    app.use('/api/todos', todoRoutes);
}

module.exports = router;