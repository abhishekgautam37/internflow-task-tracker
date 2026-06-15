const mongoose = require('mongoose');

const uri = "mongodb://abhishekgautamjc37_db_user:25SYMHcvWzDvqTfY@ac-sv45vsh-shard-00-00.rqggmd2.mongodb.net:27017,ac-sv45vsh-shard-00-01.rqggmd2.mongodb.net:27017,ac-sv45vsh-shard-00-02.rqggmd2.mongodb.net:27017/internflow?ssl=true&replicaSet=atlas-sv45vsh-shard-0&authSource=admin&retryWrites=true&w=majority";

mongoose.connect(uri)
  .then(() => {
    console.log("SUCCESS");
    process.exit(0);
  })
  .catch(err => {
    console.log("FAIL", err.message);
    
    // Try without replicaset
    const uri2 = "mongodb://abhishekgautamjc37_db_user:25SYMHcvWzDvqTfY@ac-sv45vsh-shard-00-00.rqggmd2.mongodb.net:27017,ac-sv45vsh-shard-00-01.rqggmd2.mongodb.net:27017,ac-sv45vsh-shard-00-02.rqggmd2.mongodb.net:27017/internflow?ssl=true&authSource=admin&retryWrites=true&w=majority";
    mongoose.connect(uri2).then(() => {
        console.log("SUCCESS 2");
        process.exit(0);
    }).catch(err2 => {
        console.log("FAIL 2", err2.message);
        process.exit(1);
    });
  });
