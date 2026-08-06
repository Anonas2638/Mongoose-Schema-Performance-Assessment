const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    firstName: String,
    lastName: String,
    email: String,

    // Predefined modifier removes spaces before and after the username
    username: {
        type: String,
        trim: true
    },

    password: String,

    // Custom setter and getter ensure the website has a valid prefix
    website: {
        type: String,

        set: function(url) {
            if (!url) {
                return url;
            }

            if (
                url.indexOf('http://') !== 0 &&
                url.indexOf('https://') !== 0
            ) {
                url = 'http://' + url;
            }

            return url;
        },

        get: function(url) {
            if (!url) {
                return url;
            }

            if (
                url.indexOf('http://') !== 0 &&
                url.indexOf('https://') !== 0
            ) {
                url = 'http://' + url;
            }

            return url;
        }
    },

    // Default value records when the user was created
    created: {
        type: Date,
        default: Date.now
    }
});

// Include getter-modified values when documents are converted to JSON
UserSchema.set('toJSON', { getters: true });

mongoose.model('User', UserSchema);