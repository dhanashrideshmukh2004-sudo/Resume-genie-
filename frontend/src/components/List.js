function List({ data, deleteData }) {
  return (
    <div className="row mt-4">
      {data.map((item) => (
        <div className="col-md-4 mb-3" key={item._id}>
          <div className="card shadow-sm p-3">
            <h5>{item.title}</h5>

            <p>
              <strong>Name:</strong> {item.personalInfo?.name}
            </p>

            <p>
              <strong>Email:</strong> {item.personalInfo?.email}
            </p>

            <p>
              <strong>Skills:</strong>{" "}
              {item.skills?.join(", ")}
            </p>

            <div className="d-flex justify-content-between">
              <button className="btn btn-danger btn-sm"
                onClick={() => deleteData(item._id)}>
                Delete
              </button>

              {/* 🔥 Future Edit Button */}
              <button className="btn btn-primary btn-sm">
                Edit
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default List;