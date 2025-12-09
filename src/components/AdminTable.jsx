export default function AdminTable({ bookings }) {
  return (
    <div className="table-responsive mt-4">
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Car Model</th>
            <th>Problem</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b, i) => (
            <tr key={i}>
              <td>{b.name}</td>
              <td>{b.carModel}</td>
              <td>{b.problem}</td>
              <td>
                <span
                  className={
                    b.status === "Pending"
                      ? "badge bg-warning text-dark"
                      : b.status === "Solved"
                      ? "badge bg-success"
                      : "badge bg-secondary"
                  }
                >
                  {b.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
