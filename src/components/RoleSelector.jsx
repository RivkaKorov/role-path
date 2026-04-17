import rolesData from '../data.json';

export default function RoleSelector({ selectedRole, onRoleChange }) {
  return (
    <div className="selector-container">
      <label htmlFor="role-select">Select a Programming Role:</label>
      <select
        id="role-select"
        value={selectedRole ? selectedRole.id : ''}
        onChange={(e) => {
          const selected = rolesData.find(
            (role) => role.id === parseInt(e.target.value)
          );
          onRoleChange(selected);
        }}
      >
        <option value="">-- Choose a role --</option>
        {rolesData.map((role) => (
          <option key={role.id} value={role.id}>
            {role.name}
          </option>
        ))}
      </select>
    </div>
  );
}
