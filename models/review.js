const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
    comment:{
        type : String,
        required : true
    },
    rating:{
        type : Number,
        required : true,
        min : 1,
        max : 5
    },

    author : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
    }
},{
    timestamps : true
});

module.exports = mongoose.model('Review', reviewSchema);
