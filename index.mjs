// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.js";

function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3
  };
}

// Part 1: The Scenario
// You are a developer in a very large corporation that splits its data across multiple databases. 
// Your job is to assemble this information using a single function that takes an id parameter and returns a Promise that resolves to an object containing specific data.
// The object must contain the following information, which will be gathered from the databases:
// {
//   id: number,
//   name: string,
//   username: string,
//   email: string,
//   address: {
//     street: string,
//     suite: string,
//     city: string,
//     zipcode: string,
//     geo: {
//       lat: string,
//       lng: string
//     }
//   },
//   phone: string,
//   website: string,
//   company: {
//     name: string,
//     catchPhrase: string,
//     bs: string
//   }
// }

 async function getUserById(id) {
  // Validate ID range
  if (id < 1 || id > 10) {
    return Promise.reject(new Error("Invalid ID: ID must be between 1 and 10"));
  }

  // Map of available databases
  const dbs = {db1, db2, db3};

  try {
    // Step 1: Get which database to use
    const dbName = await central(id);

    // Step 2: Check if dbName is valid
    if (!dbs[dbName]) {
      return Promise.reject(new Error(`Unknown database: ${dbName}`));
    }

    // Step 3: Fetch data from vault and selected database in parallel
    const [personalData, basicData] = await Promise.all([
      vault(id),
      dbs[dbName](id).catch(() => {
        throw new Error(`Database error: ${dbName} failed`);
      })
    ]);

    // Step 4: Combine and return the final structured user object
    return {
      id,
      name: personalData.name,
      username: basicData.username,
      email: personalData.email,
      address: personalData.address,
      phone: personalData.phone,
      website: basicData.website,
      company: basicData.company,
    };

  } catch (error) {
    // Catch any thrown errors
    return Promise.reject(error);
  }
} 

getUserById(1).then(console.log).catch(console.error);
getUserById(0).then(console.log).catch(console.error);
getUserById("not-a-number").then(console.log).catch(console.error);

/* function getUserById(id) {
  // Validation
  if (typeof id !== 'number' || id < 1 || id > 10) {
    return Promise.reject(new Error("Invalid ID: ID must be a number between 1 and 10"));
  }

  const dbs = {db1, db2, db3};

  return central(id).then(dbName => {
    if (!dbs[dbName]) {
      return Promise.reject(new Error(`Unknown database: ${dbName}`));
    }

    // Fire both requests in parallel
    const vaultPromise = vault(id);
    const dbPromise = dbs[dbName](id).catch(() => {
      throw new Error(`Database error: ${dbName} failed`);
    });

    return Promise.all([vaultPromise, dbPromise]);
  }).then(([vaultData, dbData]) => {
    return {
      id,
      name: vaultData.name,
      username: dbData.username,
      email: vaultData.email,
      address: vaultData.address,
      phone: vaultData.phone,
      website: dbData.website,
      company: dbData.company,
    };
  }).catch(err => {
    return Promise.reject(err);
  });
}

getUserById(4).then(console.log).catch(console.error);
getUserById(11).then(console.log).catch(console.error);
getUserById("abc").then(console.log).catch(console.error); */

