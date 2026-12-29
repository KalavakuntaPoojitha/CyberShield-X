def explain_finding(kind, result):
    reasons=result.get('reasons', [])
    actions={
      'URL':'Do not enter credentials or payment details unless you independently verify the domain.',
      'TRANSACTION':'Verify through your bank’s official app or a trusted phone number. Do not use contact details in an unexpected message.',
      'NETWORK':'Review the event context and validate it with an authorized security administrator.'}
    return {'title':f'{kind.title()} screening result','risk_score':result.get('risk_score',0),
            'indicators':reasons,'recommended_action':actions.get(kind,'Review the finding carefully.'),
            'note':'This summary explains prototype indicators; it is not a definitive security verdict.'}
