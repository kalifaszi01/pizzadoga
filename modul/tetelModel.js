import pool from "../db.js";

export const getAllTetel = async () => {
    const [rows] = await pool.query('SELECT * FROM tetel');
    return rows;
}
export const addTetel = async (tetel) => {
    const { razon, pazon, db } = tetel;
    const [result] = await pool.query('INSERT INTO tetel (razon, pazon, db) VALUES (?, ?, ?)', [razon, pazon, db]);
    return result;
}
export const updateTetel = async (id, tetel) => {
    const { razon, pazon, db } = tetel;
    const [result] = await pool.query('UPDATE tetel SET razon = ?, pazon = ?, db = ? WHERE id = ?', [razon, pazon, db, id]);
    return result;
}

export const deleteTetel = async (id) => {
    const [result] = await pool.query('DELETE FROM tetel WHERE id = ?', [id]);
    return result;
};