//Fichier Films.jsx
function Films() {

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">1000 film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."

        />

        <button className="btn btn-outline-secondary">
          Effacer
        </button>
      </div>


    </div>
  );
}
export default Films;