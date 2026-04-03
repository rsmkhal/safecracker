from flask import Flask, request, jsonify, send_from_directory
import os
import time

app = Flask(__name__)

def crack_safe(actual_combination: str):
    def score(guess):
        return sum(1 for a, b in zip(guess, actual_combination) if b == a)

    if not isinstance(actual_combination, str):
        raise ValueError("actual_combination must be a string")
    if len(actual_combination) != 10:
        raise ValueError("actual_combination must be exactly 10 characters")
    if not actual_combination.isdigit():
        raise ValueError("actual_combination must contain only digits")

    start = time.perf_counter()  # a bit more accurate for elapsed time than time.time()
    attempts = 0

    guess = "0000000000"
    currentscore = score(guess)

    # In the Intervue assessment I forgot to count the starting guess,
    # so I corrected that here.
    attempts += 1

    for i in range(10):
        bestdigit = guess[i]
        bestscore = currentscore

        for d in "0123456789":
            if d == guess[i]:
                continue

            nextguess = guess[:i] + d + guess[i+1:]
            s = score(nextguess)
            attempts += 1

            if s > bestscore:
                bestscore = s
                bestdigit = d

                # if changing this digit bumps the score, we found the right one for this spot
                if bestscore == currentscore + 1:
                    break

        guess = guess[:i] + bestdigit + guess[i+1:]
        currentscore = bestscore

        if currentscore == 10:
            break

    end = time.perf_counter()
    return guess, attempts, end - start


@app.route("/")
def index():
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), "index.html")


@app.route("/api/crack_safe", methods=["POST"])
def crack():
    data = request.get_json(silent=True)
    if data is None:
        return jsonify({"error": "Request body must be valid JSON"}), 400

    combo = data.get("actual_combination")
    if combo is None:
        return jsonify({"error": "Missing actual_combination"}), 400

    try:
        cracked, attempts, time_taken = crack_safe(combo)
        return jsonify({
            "cracked_combination": cracked,
            "success": cracked == combo,
            "attempts": attempts,
            "time_taken": round(time_taken, 4)
        }), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception:
        return jsonify({"error": "Internal server error"}), 500


if __name__ == "__main__":
    app.run(debug=True)