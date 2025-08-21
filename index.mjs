// Importing database functions. DO NOT MODIFY THIS LINE.
import {central, db1, db2, db3, vault} from "./databases.mjs";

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

// Dylan's Code for Part 1
/* async function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3,
  };

  try {
    if (isNaN(id) || id == undefined) throw new Error(`Incorrect ID Input`);

    const centralReturn = await central(id);

    const basicInfo = await dbs[centralReturn](id);

    const secureInfo = await vault(id);

    return { id, ...basicInfo, ...secureInfo };

  } catch (err) {
    console.error(`❌ Error - ${err.message}`);
    process.exit(1);
  }
}

getUserData(4)
  .then(data => console.log("✅ Success:", data))
  .catch(err => console.error("❌ Failed:", err.message));

getUserData("abc")
  .then(console.log)
  .catch(console.error); */


/* async function getUserById(id) {
  if (id < 1 || id > 10) {
    return Promise.reject(new Error("Invalid ID: ID must be between 1 and 10"));
  }

  const dbs = {db1, db2, db3};

  try {
    const dbName = await central(id);

    if (!dbs[dbName]) {
      return Promise.reject(new Error(`Unknown database: ${dbName}`));
    }

    const [personalData, basicData] = await Promise.all([
      vault(id),
      dbs[dbName](id).catch(() => {
        throw new Error(`Database error: ${dbName} failed`);
      })
    ]);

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
    return Promise.reject(error);
  }
} */

// getUserById(1).then(console.log).catch(console.error);
// getUserById(0).then(console.log).catch(console.error);
// getUserById("not-a-number").then(console.log).catch(console.error);

/* function getUserById(id) {
  if (typeof id !== 'number' || id < 1 || id > 10) {
    return Promise.reject(new Error("Invalid ID: ID must be a number between 1 and 10"));
  }

  const dbs = {db1, db2, db3};

  return central(id).then(dbName => {
    if (!dbs[dbName]) {
      return Promise.reject(new Error(`Unknown database: ${dbName}`));
    }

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
  }).catch(console.error);
} 

getUserById(4).then(console.log).catch(console.error);
getUserById(11).then(console.log).catch(console.error);
getUserById("abc").then(console.log).catch(console.error); */

let result = central(id)
.then((dbValue) =>
  dbs[dbValue](id).then(basicInfo => ({dbValue, basicInfo})))
.then(({dbValue, basicInfo}) =>
  vault(id).then(personalInfo => ({ id, ...basicInfo, ...personalInfo }))
)
.catch((err) => console.error(`Error - ${err.message}`))

getUserData(3).then((res) => console.log(res));

