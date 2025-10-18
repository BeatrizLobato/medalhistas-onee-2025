(function ($) {
  $(document).ready(function () {
    const sheetUrl =
      "https://raw.githubusercontent.com/BeatrizLobato/medalhistas-onee-2025/refs/heads/main/resultadosonee2025.csv";

    // Carregar CSV via PapaParse
    Papa.parse(sheetUrl, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        const data = results.data.map((row) => ({
          categoria: row["ÍCONE"] || row["ICONE"] || "",
          estudante: row["NOME DO ESTUDANTE"] || "",
          professor: row["PROFESSOR ASSOCIADO"] || "",
          escola: row["ESCOLA DO ESTUDANTE"] || "",
          cidade: row["CIDADE"] || "",
          uf: row["UF"] || "",
        }));

        // Inicializar DataTable
        $("#tabelaResultados").DataTable({
          data,
          destroy: true,
          columns: [
            { data: "categoria" },
            { data: "estudante" },
            { data: "professor" },
            { data: "escola" },
            { data: "cidade" },
            { data: "uf" },
          ],
          pageLength: 25,
          language: {
            url: "https://cdn.datatables.net/plug-ins/1.13.6/i18n/pt-BR.json",
            search: "🔍 Buscar:",
            searchPlaceholder: "Digite nome, professor ou escola",
            lengthMenu: "Exibir _MENU_ resultados por página",
            info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
          },
          order: [[1, "asc"]],
        });
      },
      error: function (err) {
        console.error("Erro ao carregar CSV:", err);
        alert(
          "Não foi possível carregar os dados. Verifique o link ou tente novamente mais tarde."
        );
      },
    });
  });
})(jQuery);
