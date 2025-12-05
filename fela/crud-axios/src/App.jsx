import { useEffect, useState } from 'react'

export default function App() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('https://randomuser.me/api/?results=10')
      .then((res) => res.json())
      .then((data) => {
        const usersWithVotes = data.results.map((user) => ({
          ...user,
          votes: 0,
        }))
        setUsers(usersWithVotes)
      })
  }, [])

  const handleVote = (index, amount) => {
    const updated = [...users]
    updated[index].votes += amount
    setUsers(updated)
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user, index) => (
        <div
          key={index}
          className="p-4 bg-white rounded-2xl shadow-md flex flex-col items-center"
        >
          <img
            src={user.picture.large}
            alt="profile"
            className="rounded-full w-32 h-32 mb-4"
          />
          <h2 className="text-xl font-semibold mb-2">
            {user.name.first} {user.name.last}
          </h2>
          <div className="flex items-center gap-4 mt-3">
            <button
              className="px-3 py-1 rounded-xl bg-green-200 hover:bg-green-300"
              onClick={() => handleVote(index, 1)}
            >
              👍 Like
            </button>
            <button
              className="px-3 py-1 rounded-xl bg-red-200 hover:bg-red-300"
              onClick={() => handleVote(index, -1)}
            >
              👎 Dislike
            </button>
          </div>
          <p className="mt-3 text-lg font-medium">Szavazatok: {user.votes}</p>
        </div>
      ))}
    </div>
  )
}
