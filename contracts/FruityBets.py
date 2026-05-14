
# FruityBets - GenLayer Prediction Market Module

from typing import List

class Bet:
    def __init__(self, bet_id, question, creator):
        self.id = bet_id
        self.question = question
        self.creator = creator
        self.status = "ACTIVE"

class FruityBets:

    def __init__(self):
        self.bets: List[Bet] = []

    def create_bet(self, question: str, creator: str):

        bet = Bet(
            len(self.bets),
            question,
            creator
        )

        self.bets.append(bet)

        return bet.id

    def resolve_bet(self, bet_id: int, result: str):

        self.bets[bet_id].status = result

    def get_bets(self):

        return self.bets

    def get_bet(self, bet_id: int):

        return self.bets[bet_id]


# simple local test
if __name__ == "__main__":

    app = FruityBets()

    new_bet = app.create_bet(
        "APL will outperform BNN",
        "0x123"
    )

    app.resolve_bet(new_bet, "YES")

    print(app.get_bet(new_bet).__dict__)

