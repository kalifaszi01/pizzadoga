import pool from "../db.js";

export const getAllPizzas = async () => {
    const [rows] = await pool.query('SELECT * FROM pizza');
    return rows;
}
export const getPizzaByPazon = async (pazon) => {
    const [rows] = await pool.query('SELECT * FROM pizza WHERE pazon = ?', [pazon]);
    return rows[0];
}
export const addPizza = async (pizza) => {
    const { pazon, pnev, par } = pizza;
    const [result] = await pool.query('INSERT INTO pizza (pazon, pnev, par) VALUES (?, ?, ?)', [pazon, pnev, par]);
    return result.insertId;
}
export const updatePizza = async (pazon, pizza) => {
    const { pnev, par } = pizza;
    const [result] = await pool.query('UPDATE pizza SET pnev = ?, par = ? WHERE pazon = ?', [pnev, par, pazon]);
    return result.affectedRows;
}
export const deletePizza = async (pazon) => {
    const [result] = await pool.query('DELETE FROM pizza WHERE pazon = ?', [pazon]);
    return result.affectedRows;
}; 