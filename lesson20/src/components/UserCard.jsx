function UserCard({ user, onDelete }) {
  return (
    <div className="user-card">
      <p>
        <strong>{user.name}</strong> — {user.email}
      </p>
      <button onClick={() => onDelete(user.id)}>Delete</button>
    </div>
  );
}

export default UserCard;
