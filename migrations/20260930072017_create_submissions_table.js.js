exports.up = function (knex) {
  return knex.schema.createTable("submissions", (table) => {
    table.increments("id").primary();
    table.integer("assignment_id").unsigned().notNullable()
      .references("id").inTable('assignments').onDelete('CASCADE');
    table.integer("student_id").unsigned().notNullable()
      .references("id").inTable("users").onDelete("CASCADE");
    table.text("content").notNullable();
    table.string("grade");
    table.timestamps(true, true);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists("submissions");
};
