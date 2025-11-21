import pool from "../db.js";

export const getAllFutars = async () => {
    const [rows] = await pool.query('SELECT * FROM futar');
    return rows;
};
export const getFutarByFazon = async (fazon) => {
    const [rows] = await pool.query('SELECT * FROM futar WHERE fazon = ?', [fazon]);
    return rows[0];
}
export const addFutar = async (futar) => {
    const { fazon, fnev, ftel } = futar;
    const [result] = await pool.query('INSERT INTO futar (fazon, fnev, ftel) VALUES (?, ?, ?)', [fazon, fnev, ftel]);
    return result;
}
export const updateFutar = async (fazon, futar) => {
    const { fnev, ftel } = futar;
    const [result] = await pool.query('UPDATE futar SET fnev = ?, ftel = ? WHERE fazon = ?', [fnev, ftel, fazon]);
    return result;
}
export const deleteFutar = async (fazon) => {
    const [result] = await pool.query('DELETE FROM futar WHERE fazon = ?', [fazon]);
    return result;
};