| Step | Command                                       | Purpose                   |
| ---- | --------------------------------------------- | ------------------------- |
| 1    | `npm init -y`                                 | Create project            |
| 2    | `npm install express express-graphql graphql` | Install GraphQL packages  |
| 3    | `node server.js`                              | Run GraphQL server        |
| 4    | Open `http://localhost:4000/graphql`          | Test queries via GraphiQL |

If the second command gives error, try below ->
    npm install express express-graphql graphql --legacy-peer-deps
