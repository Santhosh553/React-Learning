// Import React hooks used to manage state and side effects.
import { useEffect, useState } from 'react';

// Import the application's CSS styles.
import './App.css';

function App() {
  // Store the list of users received from the API.
  const [users, setUsers] = useState([]);

  // Store the currently selected page number.
  const [currentPage, setCurrentPage] = useState(1);

  // Specify how many users should appear on each page.
  const usersPerPage = 5;

  // Calculate the total number of pages.
  // Math.ceil ensures a partially filled final page is included. 10/5 = 2, but 11/5 = 2.2, which rounds up to 3 pages.
  const totalPages = Math.ceil(users.length / usersPerPage);

  // Calculate the users that should appear on the current page.
  // slice(startIndex, endIndex) returns users from startIndex up to, but not including, endIndex.
  // Example: If currentPage is 2 and usersPerPage is 5, this becomes users.slice(5, 10),
  // which displays users at indexes 5–9 (the 6th through 10th users).
  const visibleUsers = users.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  // useEffect runs after the component mounts.
  // The empty dependency array [] means this effect runs only once.
  useEffect(() => {
    console.log("Component mounted");

    // Send a GET request to the JSONPlaceholder API.
    // This public API does not require an API key.
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        // Check whether the HTTP response was successful.
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        // Convert the response body from JSON into a JavaScript array.
        return response.json();
      })
      .then((data) => {
        // Store the received users in the users state.
        setUsers(data);
      })
      .catch((error) => {
        // Log an error if the request or JSON conversion fails.
        console.error("Failed to fetch users:", error);
      });

    // This cleanup function runs when the component is unmounted.
    return () => {
      console.log("Component unmounted");
    };
  }, []);

  // JSX that defines the component's visual output.
  return (
    <div className="App">
      <h1>Users List</h1>

      {/* Display user data in a table. */}
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {/* Create one table row for each visible user. */}
          {visibleUsers.map((user) => (
            // The key helps React efficiently identify and update rows.
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>
                {/* Show the selected user's ID in a browser alert. */}
                <button onClick={() => alert(`User ID: ${user.id}`)}>
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination controls. */}
      <div aria-label="Pagination controls">
        <button
          // Decrease the page number when the button is clicked.
          onClick={() => setCurrentPage((page) => page - 1)}

          // Disable this button when the user is on the first page.
          disabled={currentPage === 1}
        >
          Previous
        </button>

        {/* Display the current page and total number of pages.
            If there are no users, display page 1 of 1. */}
        <span>
          {' '}Page {currentPage} of {totalPages || 1}{' '}
        </span>

        <button
          // Increase the page number when the button is clicked.
          onClick={() => setCurrentPage((page) => page + 1)}

          // Disable this button on the final page.
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

// Export App so it can be rendered from index.js.
export default App;