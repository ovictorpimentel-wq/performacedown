import CountdownTimer from '@/components/CountdownTimer';
import logo from '@/assets/logo.png';
import backgroundImage from '@/assets/background.png';

const Index = () => {
  return (
    <main 
      className="min-h-screen bg-background flex items-center justify-center px-4 py-6 bg-cover bg-center bg-no-repeat" 
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="max-w-4xl w-full mx-auto text-center space-y-4 md:space-y-6">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img src={logo} alt="Performance Pro" className="h-12 md:h-16 w-auto" />
        </div>

        {/* Main Title - The Hook */}
        <h1 className="md:text-4xl lg:text-5xl text-primary uppercase leading-tight text-2xl font-bold">
          ESPERE! Sua vaga no Performance Pro ficou R$ 50 mais fácil!
        </h1>

        {/* Subtitle - The Logic */}
        <div className="space-y-4">
          <p className="text-base md:text-lg text-foreground max-w-2xl mx-auto leading-relaxed">
            Eu vi que você chegou até aqui. Para te ajudar a dar o passo final e se tornar uma pessoa melhor, 
            liberei um cupom <strong className="text-primary">exclusivo para você</strong>.
          </p>
        </div>

        {/* Countdown - The Urgency */}
        <div className="space-y-3 py-3">
          <p className="text-base md:text-lg text-foreground font-semibold">
            Esta oferta única expira em:
          </p>
          <CountdownTimer />
        </div>

        {/* CTA Button - The Decision */}
        <div className="space-y-6">
          <button 
            className="w-full max-w-2xl mx-auto px-4 py-4 text-xs md:text-lg font-black text-primary-foreground uppercase rounded-lg shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 hover:shadow-primary/50 whitespace-nowrap" 
            style={{
              background: 'linear-gradient(135deg, rgb(155, 118, 23), rgb(217, 165, 32), rgb(232, 194, 100))'
            }}
          >
            QUERO MEU DESCONTO DE R$ 50 AGORA!
          </button>

          {/* Supporting CTA Text - Clear Advantage */}
          <div className="text-lg md:text-xl text-foreground space-y-2">
            <p>
              De <span className="line-through opacity-60">R$ 499</span> por apenas
            </p>
            <p>
              <strong className="text-primary text-xl md:text-2xl">12x de R$ 15,20</strong>
              {' '}ou{' '}
              <strong className="text-primary text-xl md:text-2xl">R$ 147 à vista</strong>
            </p>
          </div>
        </div>

        {/* Refusal Link - The Consequence */}
        <div className="pt-8">
          <div className="text-sm text-muted-foreground hover:text-foreground underline transition-colors cursor-pointer inline-block">
            Não, obrigado. Abro mão do desconto e da minha transformação.
          </div>
        </div>
      </div>
    </main>
  );
};

export default Index;