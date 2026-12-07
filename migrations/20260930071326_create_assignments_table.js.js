exports.up = function (knex) {
  return knex.schema.createTable("assignments", (table) => {
    table.increments("id").primary();
    table.string("title").notNullable();
    table.string("course"); // Changed text to string (recommended for short course names/codes)
    table.text("description");
    table.date("due_date");
    table.integer("created_by")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE"); // Fixed syntax here
    table.timestamps(true, true);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists("assignments");
};