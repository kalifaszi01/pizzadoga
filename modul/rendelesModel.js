import pool from "../db.js";

export const getAllRendelesek = async () => {
    console.log('Fetching all rendeles with total amounts');
    const [rows] = await pool.query(`
        SELECT rendeles.razon, rendeles.vazon, rendeles.fazon, rendeles.idopont,
               SUM(pizza.par * tetel.db) AS osszeg
        FROM rendeles
        JOIN tetel ON rendeles.razon = tetel.razon
        JOIN pizza ON tetel.pazon = pizza.pazon
        GROUP BY rendeles.razon, rendeles.vazon, rendeles.fazon, rendeles.idopont
 `);
    return rows;
}

export const getRendelesByRazon = async (razon) => {
    const [rows] = await pool.query('SELECT * FROM pizza WHERE razon = ?', [razon]);
    return rows[0];
}
export const addRendeles = async (rendeles) => {
    const { razon, vazon, fazon, idopont } = rendeles;
    const [result] = await pool.query('INSERT INTO rendeles (razon, vazon, fazon, idopont) VALUES (?, ?, ?, ?)', [razon, vazon, fazon, idopont]);
    return result;
}

export const deleteRendeles = async (razon) => {
    const [result] = await pool.query('DELETE FROM rendeles WHERE razon = ?', [razon]);
    return result;
};
    
    