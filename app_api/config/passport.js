const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');
const User = require('../modules/user');

const User = mongoose.model('User');


passport.use(new LocalStrategy({
    usernameField: 'email',
},async (email, password, done) => {
    const q = await User.findOne({ email: email }).exec();
    if (!q) {
        return done(null, false, { message: 'Incorrect Username or Password' });

    }
    if (!q.validatePassword(password)) {
        return done(null, false, { message: 'Incorrect Username or Password' });

    }
    return done(null, q);
}));



