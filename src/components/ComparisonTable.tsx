import { TrendingDown } from 'lucide-react';

export default function ComparisonTable() {
  const tableData = [
    { label: "LOCAÇÃO", localiza: "750,00", global: "1.500,00", highlight: true },
    { label: "COMBUSTÍVEL 1750 KM", localiza: "875,00", global: "-" },
    { label: "KM EXCEDENTE", localiza: "175,00", global: "-" },
    { label: "VALOR FINAL", localiza: "1.800,00", global: "1.500,00", highlight: true, bold: true },
    { label: "MOTOR", localiza: "COMBUSTÃO", global: "ELÉTRICO", highlight: true },
    { label: "CÂMBIO", localiza: "MANUAL", global: "ELÉTRICO", highlight: true },
    { label: "CATEGORIA", localiza: "CONFORT", global: "BLACK", highlight: true },
    { label: "GANHOS", localiza: "$", global: "$$$", highlight: true },
    { label: "ACÚSTICO", localiza: "BARULHO", global: "SILÊNCIO", highlight: true },
    { label: "VALOR DO VEÍCULO", localiza: "80.000,00", global: "126.900,00", highlight: true, bold: true }
  ];

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#0b53b4]/10 px-4 py-2 rounded-full">
            <TrendingDown size={18} className="text-[#0b53b4]" />
            <span className="text-sm font-semibold text-[#0b53b4]">Economia Garantida</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-[#09264d]">
            Comparativo de Locação
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Veja a economia com o JAC E-JS1 da Global X Transportes
          </p>
        </div>

        <div className="hidden md:block overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-2xl border-4 border-cyan-400 shadow-xl bg-slate-700 p-1">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-cyan-200">
                    <th className="px-8 py-6 text-left font-black text-slate-900 uppercase text-lg tracking-wider">
                      Empresa
                    </th>
                    <th className="px-8 py-6 text-center font-black text-slate-900 uppercase text-lg tracking-wider">
                      LOCALIZA
                    </th>
                    <th className="px-8 py-6 text-center font-black text-slate-900 uppercase text-lg tracking-wider">
                      GLOBAL X TRANSPORTES
                    </th>
                  </tr>
                  <tr className="bg-cyan-100">
                    <th className="px-8 py-3"></th>
                    <th className="px-8 py-3 text-center font-black text-slate-900 text-base">
                      CRONOS
                    </th>
                    <th className="px-8 py-3 text-center font-black text-slate-900 text-base">
                      JAC E-JS1
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y-2 divide-slate-200">
                  {tableData.map((row, idx) => (
                    <tr
                      key={idx}
                      className={`${row.highlight ? 'bg-cyan-100' : 'bg-white'}`}
                    >
                      <td className={`px-8 py-5 text-left font-black text-slate-900 uppercase tracking-wide ${row.bold ? 'text-base' : 'text-sm'}`}>
                        {row.label}
                      </td>
                      <td className={`px-8 py-5 text-center text-slate-900 ${row.bold ? 'font-black text-base' : 'font-semibold text-sm'}`}>
                        {row.localiza}
                      </td>
                      <td className={`px-8 py-5 text-center text-slate-900 font-black ${row.bold ? 'text-base' : 'text-sm'}`}>
                        {row.global}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="md:hidden space-y-6">
          <div className="bg-cyan-100 rounded-2xl p-6 text-slate-900 border-2 border-cyan-400">
            <h3 className="text-lg font-black mb-6 uppercase">Localiza - Cronos</h3>
            <div className="space-y-4">
              {tableData.map((row, idx) => (
                <div key={idx} className="border-t border-cyan-300 pt-4">
                  <p className="text-sm font-black uppercase">{row.label}</p>
                  <p className={`text-xl font-black text-slate-900 ${row.bold ? 'text-2xl' : ''}`}>
                    {row.localiza}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-cyan-100 rounded-2xl p-6 text-slate-900 border-2 border-cyan-400">
            <h3 className="text-lg font-black mb-6 uppercase">Global X Transportes - JAC E-JS1</h3>
            <div className="space-y-4">
              {tableData.map((row, idx) => (
                <div key={idx} className="border-t border-cyan-300 pt-4">
                  <p className="text-sm font-black uppercase">{row.label}</p>
                  <p className={`text-xl font-black text-slate-900 ${row.bold ? 'text-2xl' : ''}`}>
                    {row.global}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
