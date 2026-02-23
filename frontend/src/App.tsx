import { useState, useEffect } from 'react'
import './App.css'

interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
}

interface Account {
  id: number;
  userId: number;
  accountNumber: string;
  balance: number;
  currency: string;
}

function App() {
  const [status, setStatus] = useState<string>('Loading...')
  const [loading, setLoading] = useState<boolean>(true)
  const [users, setUsers] = useState<User[]>([])
  const [newUser, setNewUser] = useState<User>({ id: 0, username: '', email: '', fullName: '' })
  const [message, setMessage] = useState<string>('')
  const [accounts, setAccounts] = useState<Record<number, Account[]>>({})

  useEffect(() => {
    checkHealth()
    fetchUsers()
  }, [])

  const checkHealth = () => {
    fetch('/api/users/health')
      .then(response => response.text())
      .then(data => {
        setStatus(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching health check:', error)
        setStatus('System Offline (Check Console)')
        setLoading(false)
      })
  }

  const fetchUsers = () => {
    fetch('/api/users')
      .then(response => response.json())
      .then((data: User[]) => {
        setUsers(data)
        // Fetch accounts for each user
        data.forEach(user => fetchAccounts(user.id))
      })
      .catch(error => console.error('Error fetching users:', error))
  }

  const fetchAccounts = (userId: number) => {
    fetch(`/api/accounts/user/${userId}`)
      .then(response => response.json())
      .then(data => {
        setAccounts(prev => ({ ...prev, [userId]: data }))
      })
      .catch(error => console.error(`Error fetching accounts for user ${userId}:`, error))
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    fetch('/api/users/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: newUser.username,
        email: newUser.email,
        fullName: newUser.fullName
      }),
    })
      .then(response => {
        if (!response.ok) throw new Error('Registration failed')
        return response.json()
      })
      .then(() => {
        setMessage('User registered successfully!')
        setNewUser({ id: 0, username: '', email: '', fullName: '' })
        fetchUsers()
      })
      .catch(error => {
        console.error('Error registering user:', error)
        setMessage('Registration failed. Username or Email might be taken.')
      })
  }

  const createAccount = (userId: number) => {
    fetch(`/api/accounts/create?userId=${userId}`, {
      method: 'POST'
    })
      .then(response => {
        if (!response.ok) throw new Error('Account creation failed')
        return response.json()
      })
      .then(() => {
        fetchAccounts(userId)
        alert('Bank Account created successfully!')
      })
      .catch(error => {
        console.error('Error creating account:', error)
        alert('Failed to create account.')
      })
  }

  return (
    <div className="container">
      <h1>OpenBank Digital System</h1>
      
      <div className="card">
        <h2>System Status</h2>
        <div className={`status-indicator ${status.includes('running') ? 'online' : 'offline'}`}>
          {loading ? 'Checking...' : status}
        </div>
        <p>
          Connected to: <strong>API Gateway (Port 8080)</strong> &rarr; <strong>Microservices</strong>
        </p>
      </div>

      <div className="card">
        <h2>User Registration</h2>
        <form onSubmit={handleRegister} className="register-form">
          <input
            type="text"
            placeholder="Username"
            value={newUser.username}
            onChange={e => setNewUser({ ...newUser, username: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={e => setNewUser({ ...newUser, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Full Name"
            value={newUser.fullName}
            onChange={e => setNewUser({ ...newUser, fullName: e.target.value })}
            required
          />
          <button type="submit">Register User</button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>

      <div className="card">
        <h2>Registered Users & Accounts</h2>
        {users.length === 0 ? (
          <p>No users registered yet.</p>
        ) : (
          <ul className="user-list">
            {users.map(user => (
              <li key={user.id} className="user-item">
                <div className="user-info">
                  <strong>{user.fullName}</strong> ({user.username})
                  <br />
                  <small>{user.email}</small>
                </div>
                
                <div className="account-section">
                  {accounts[user.id] && accounts[user.id].length > 0 ? (
                    <ul className="account-list">
                      {accounts[user.id].map(acc => (
                        <li key={acc.id} className="account-item">
                          💳 {acc.accountNumber}
                          <br />
                          💰 <strong>{acc.balance} {acc.currency}</strong>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="no-accounts">No accounts</p>
                  )}
                  <button onClick={() => createAccount(user.id)} className="create-account-btn">
                    + Open Account
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
