import pool from "../db.js";

export const getAllVevo = async () => {
    const [rows] = await pool.query('SELECT * FROM vevo');
    return rows;
}
export const getVevoByVazon = async (vazon) => {
    const [rows] = await pool.query('SELECT * FROM vevo WHERE vazon = ?', [vazon]);
    return rows[0];
}
export const addVevo = async (vevo) => {
    const { vazon, vnev, vcim } = vevo;
    const [result] = await pool.query('INSERT INTO vevo (vazon, vnev, vcim) VALUES (?, ?, ?)', [vazon, vnev, vcim]);
    return result.insertId;
}
export const updateVevo = async (vazon, vevo) => {
    const { vnev, vcim } = vevo;
    const [result] = await pool.query('UPDATE vevo SET vnev = ?, vcim = ? WHERE vazon = ?', [vnev, vcim, vazon]);
    return result.affectedRows;
}
export const deleteVevo = async (vazon) => {
    const [result] = await pool.query('DELETE FROM vevo WHERE vazon = ?', [vazon]);
    return result.affectedRows;
};
