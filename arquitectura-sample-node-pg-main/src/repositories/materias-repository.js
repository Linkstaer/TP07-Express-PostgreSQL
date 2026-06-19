import DBConfig from '../configs/db-config.js';

export default class MateriasRepository {

    getAllAsync = async () => {
        const client = await DBConfig.connectDB();
        const result = await client.query("SELECT * FROM materias");
        client.release();
        return result.rows;
    }

    getByIdAsync = async (id) => {
        const client = await DBConfig.connectDB();

        const result = await client.query(
            "SELECT * FROM materias WHERE id = $1",
            [id]
        );

        client.release();

        return result.rows[0];
    }

    createAsync = async (materia) => {
        const client = await DBConfig.connectDB();

        const result = await client.query(
            "INSERT INTO materias(nombre) VALUES($1) RETURNING id",
            [materia.nombre]
        );

        client.release();

        return result.rows[0].id;
    }

    updateAsync = async (id, materia) => {
        const client = await DBConfig.connectDB();

        const result = await client.query(
            "UPDATE materias SET nombre = $2 WHERE id = $1",
            [id, materia.nombre]
        );

        client.release();

        return result.rowCount;
    }

    deleteAsync = async (id) => {
        const client = await DBConfig.connectDB();

        const result = await client.query(
            "DELETE FROM materias WHERE id = $1",
            [id]
        );

        client.release();

        return result.rowCount;
    }
}