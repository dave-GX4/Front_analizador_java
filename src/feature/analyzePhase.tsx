import { useState } from 'react';
import { Check, X, Code, FileText, Zap, Cpu } from 'lucide-react';

interface Token {
  type: string;
  value: string;
  line: number;
  column: number;
}

interface TokenStats {
  PR: number;
  ID: number;
  Números: number;
  Símbolos: number;
  Errores: number;
  Total: number;
}

interface AnalysisResult {
  success: boolean;
  message: string;
  tokens?: Token[];
  stats?: TokenStats;
  errors?: string[];
  variables?: { [key: string]: number };
  operations?: string[];
}

function App() {
  const [code, setCode] = useState(`class opera {
  int a = 5;
  int up = 3;
  int c = 1; 

  public void operacion() {
    a = 1 + a - 2 + 2;
    int b = 3 + up * 2 - 1;
    c = 2 - c + 3 * up;
  }
}`);
  
  const [lexicalResult, setLexicalResult] = useState<AnalysisResult | null>(null);
  const [syntacticResult, setSyntacticResult] = useState<AnalysisResult | null>(null);
  const [semanticResult, setSemanticResult] = useState<AnalysisResult | null>(null);
  const [intermediateResult, setIntermediateResult] = useState<AnalysisResult | null>(null);
  
  const [loading, setLoading] = useState<string | null>(null);

  const analyzePhase = async (phase: string, endpoint: string, setResult: (result: AnalysisResult) => void) => {
    setLoading(phase);
    try {
      const response = await fetch(`http://localhost:8080/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      });
      
      const result = await response.json();
      setResult(result);
    } catch (error) {
      setResult({
        success: false,
        message: `Error al conectar con el servidor: ${error}`,
      });
    } finally {
      setLoading(null);
    }
  };

  const resetAnalysis = () => {
    setLexicalResult(null);
    setSyntacticResult(null);
    setSemanticResult(null);
    setIntermediateResult(null);
  };

  const canRunSyntactic = lexicalResult?.success === true;
  const canRunSemantic = canRunSyntactic && syntacticResult?.success === true;
  const canRunIntermediate = canRunSemantic && semanticResult?.success === true;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Analizador de Código Java
          </h1>
          <p className="text-slate-600">
            Análisis Léxico, Sintáctico, Semántico y Código Intermedio
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor de Código */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-slate-800 flex items-center">
                  <Code className="mr-2" size={20} />
                  Editor de Código
                </h2>
                <button
                  onClick={resetAnalysis}
                  className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
                >
                  Limpiar Análisis
                </button>
              </div>
              <textarea
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  resetAnalysis();
                }}
                className="w-full h-80 p-4 border border-slate-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Ingresa tu código Java aquí..."
              />
            </div>

            {/* Botones de Análisis */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Fases de Análisis</h3>
              <div className="space-y-3">
                <button
                  onClick={() => analyzePhase('lexical', 'lexical', setLexicalResult)}
                  disabled={loading === 'lexical'}
                  className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors"
                >
                  <FileText className="mr-2" size={20} />
                  {loading === 'lexical' ? 'Analizando...' : '1. Análisis Léxico'}
                </button>
                
                <button
                  onClick={() => analyzePhase('syntactic', 'syntactic', setSyntacticResult)}
                  disabled={!canRunSyntactic || loading === 'syntactic'}
                  className="w-full flex items-center justify-center px-4 py-3 bg-green-600 hover:bg-green-700 disabled:bg-slate-400 text-white rounded-lg font-medium transition-colors"
                >
                  <Check className="mr-2" size={20} />
                  {loading === 'syntactic' ? 'Analizando...' : '2. Análisis Sintáctico'}
                </button>
                
                <button
                  onClick={() => analyzePhase('semantic', 'semantic', setSemanticResult)}
                  disabled={!canRunSemantic || loading === 'semantic'}
                  className="w-full flex items-center justify-center px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-400 text-white rounded-lg font-medium transition-colors"
                >
                  <Zap className="mr-2" size={20} />
                  {loading === 'semantic' ? 'Analizando...' : '3. Análisis Semántico'}
                </button>
                
                <button
                  onClick={() => analyzePhase('intermediate', 'intermediate', setIntermediateResult)}
                  disabled={!canRunIntermediate || loading === 'intermediate'}
                  className="w-full flex items-center justify-center px-4 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-slate-400 text-white rounded-lg font-medium transition-colors"
                >
                  <Cpu className="mr-2" size={20} />
                  {loading === 'intermediate' ? 'Ejecutando...' : '4. Código Intermedio'}
                </button>
              </div>
            </div>
          </div>

          {/* Resultados */}
          <div className="space-y-6">
            {/* Análisis Léxico */}
            {lexicalResult && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <FileText className="mr-2" size={20} />
                  Análisis Léxico
                  {lexicalResult.success ? (
                    <Check className="ml-2 text-green-500" size={20} />
                  ) : (
                    <X className="ml-2 text-red-500" size={20} />
                  )}
                </h3>
                
                {lexicalResult.success ? (
                  <>
                    {/* Estadísticas */}
                    {lexicalResult.stats && (
                      <div className="mb-4">
                        <h4 className="font-medium mb-2">Estadísticas de Tokens</h4>
                        <div className="grid grid-cols-3 gap-2 text-sm">
                          <div className="bg-blue-50 p-2 rounded">PR: {lexicalResult.stats.PR}</div>
                          <div className="bg-green-50 p-2 rounded">ID: {lexicalResult.stats.ID}</div>
                          <div className="bg-yellow-50 p-2 rounded">Números: {lexicalResult.stats.Números}</div>
                          <div className="bg-purple-50 p-2 rounded">Símbolos: {lexicalResult.stats.Símbolos}</div>
                          <div className="bg-red-50 p-2 rounded">Errores: {lexicalResult.stats.Errores}</div>
                          <div className="bg-slate-50 p-2 rounded font-medium">Total: {lexicalResult.stats.Total}</div>
                        </div>
                      </div>
                    )}
                    
                    {/* Tabla de Tokens */}
                    {lexicalResult.tokens && (
                      <div className="overflow-x-auto">
                        <h4 className="font-medium mb-2">Tokens Identificados</h4>
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-slate-50">
                              <th className="p-2 text-left">Tipo</th>
                              <th className="p-2 text-left">Valor</th>
                              <th className="p-2 text-left">Línea</th>
                              <th className="p-2 text-left">Columna</th>
                            </tr>
                          </thead>
                          <tbody>
                            {lexicalResult.tokens.map((token, index) => (
                              <tr key={index} className="border-t hover:bg-slate-50">
                                <td className="p-2 font-medium">{token.type}</td>
                                <td className="p-2 font-mono">{token.value}</td>
                                <td className="p-2">{token.line}</td>
                                <td className="p-2">{token.column}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-red-600 bg-red-50 p-3 rounded">
                    {lexicalResult.message}
                  </div>
                )}
              </div>
            )}

            {/* Análisis Sintáctico */}
            {syntacticResult && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Check className="mr-2" size={20} />
                  Análisis Sintáctico
                  {syntacticResult.success ? (
                    <Check className="ml-2 text-green-500" size={20} />
                  ) : (
                    <X className="ml-2 text-red-500" size={20} />
                  )}
                </h3>
                <div className={`p-3 rounded ${syntacticResult.success ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                  {syntacticResult.message}
                  {syntacticResult.errors && syntacticResult.errors.length > 0 && (
                    <ul className="mt-2 ml-4 list-disc">
                      {syntacticResult.errors.map((error, index) => (
                        <li key={index}>{error}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {/* Análisis Semántico */}
            {semanticResult && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Zap className="mr-2" size={20} />
                  Análisis Semántico
                  {semanticResult.success ? (
                    <Check className="ml-2 text-green-500" size={20} />
                  ) : (
                    <X className="ml-2 text-red-500" size={20} />
                  )}
                </h3>
                <div className={`p-3 rounded ${semanticResult.success ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                  {semanticResult.message}
                  {semanticResult.errors && semanticResult.errors.length > 0 && (
                    <ul className="mt-2 ml-4 list-disc">
                      {semanticResult.errors.map((error, index) => (
                        <li key={index}>{error}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {/* Código Intermedio */}
            {intermediateResult && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Cpu className="mr-2" size={20} />
                  Código Intermedio
                  {intermediateResult.success ? (
                    <Check className="ml-2 text-green-500" size={20} />
                  ) : (
                    <X className="ml-2 text-red-500" size={20} />
                  )}
                </h3>
                
                {intermediateResult.success ? (
                  <>
                    {/* Variables y sus valores */}
                    {intermediateResult.variables && (
                      <div className="mb-4">
                        <h4 className="font-medium mb-2">Valores de Variables</h4>
                        <div className="bg-slate-50 p-3 rounded font-mono text-sm">
                          {Object.entries(intermediateResult.variables).map(([name, value]) => (
                            <div key={name} className="mb-1">
                              {name} = {value}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Operaciones ejecutadas */}
                    {intermediateResult.operations && (
                      <div>
                        <h4 className="font-medium mb-2">Operaciones Ejecutadas</h4>
                        <div className="bg-slate-50 p-3 rounded font-mono text-sm space-y-1">
                          {intermediateResult.operations.map((operation, index) => (
                            <div key={index}>{operation}</div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-red-600 bg-red-50 p-3 rounded">
                    {intermediateResult.message}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;