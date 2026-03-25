from genlayer import *

@gl_contract
class FruityBets:
    def __init__(self):
        self.bets = Array(Bet)
        self.owner = Address(msg.sender)

    @gl_export
    def create_bet(self, question: str, icon: str, pool_amount: int, ends_in_days: int):
        new_bet = Bet(
            id=len(self.bets),
            question=question,
            icon=icon,
            pool=pool_amount,
            ends_at=block.timestamp + (ends_in_days * 86400),
            status="Active",
            ai_confidence="Calculating..."
        )
        self.bets.append(new_bet)
        return new_bet.id

    @gl_export
    def resolve_bet(self, bet_id: int):
        bet = self.bets[bet_id]
        
        # Intelligent Oracle Logic
        # This is where GenLayer's AI consensus shines!
        prompt = f"Based on current real-world data and news, resolve this prediction: '{bet.question}'. Answer only 'YES' or 'NO' and provide a confidence percentage."
        
        # In GenLayer, the AI consensus will process this prompt
        # and return a deterministic result agreed upon by validators.
        result = ai.generate_content(prompt)
        
        if "YES" in result.upper():
            bet.status = "Resolved: YES"
        else:
            bet.status = "Resolved: NO"
            
        bet.ai_confidence = result.split("%")[0].split()[-1] + "%"
        return result

@gl_data
class Bet:
    id: int
    question: str
    icon: str
    pool: int
    ends_at: int
    status: str
    ai_confidence: str
